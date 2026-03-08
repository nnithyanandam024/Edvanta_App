from flask import Flask, request, jsonify
import feedparser
from sentence_transformers import SentenceTransformer, util
import apscheduler.schedulers.background as bg_scheduler
import threading
import json
import time

app = Flask(__name__)

# Load local models (can take a minute on init)
model = SentenceTransformer('all-MiniLM-L6-v2')
cache_lock = threading.Lock()

articles_cache = []
articles_embeddings = None

RSS_FEEDS = {
    "hackathons": "https://feeds.devpost.com/hackathons.rss",
    "tech_news": "https://hnrss.org/frontpage",
    "ai_news": "https://export.arxiv.org/rss/cs.AI"
}

def fetch_and_embed_feeds():
    """Background task to fetch RSS, embed text, and store in memory cache."""
    global articles_cache, articles_embeddings
    new_articles = []
    
    print("Fetching feeds...")
    for category, url in RSS_FEEDS.items():
        try:
            feed = feedparser.parse(url)
            for entry in feed.entries[:15]: # Limit to top 15 per feed for memory/speed
                desc = entry.get('description', entry.get('summary', ''))
                # cleanup basic html loosely
                desc = desc.replace("<p>", "").replace("</p>", "").replace("<br/>", "")
                
                new_articles.append({
                    "title": entry.title,
                    "link": entry.link,
                    "description": desc[:500], # truncate
                    "source": "DevPost" if category == "hackathons" else ("Hacker News" if category == "tech_news" else "ArXiv"),
                    "category": category,
                    "published": entry.get('published', '')
                })
        except Exception as e:
            print(f"Error fetching {url}: {e}")

    if not new_articles:
        return

    # Create Embeddings
    print(f"Embedding {len(new_articles)} articles...")
    texts_to_embed = [f"{a['title']} {a['description']}" for a in new_articles]
    
    # Compute embeddings
    embeddings = model.encode(texts_to_embed, convert_to_tensor=True)
    
    with cache_lock:
        articles_cache = new_articles
        articles_embeddings = embeddings
        
    print("Feed update complete.")

# Initialize scheduler
scheduler = bg_scheduler.BackgroundScheduler()
scheduler.add_job(func=fetch_and_embed_feeds, trigger="interval", hours=2)
scheduler.start()

# Also trigger immediate fetch in a background thread so server boots up faster
threading.Thread(target=fetch_and_embed_feeds).start()

@app.route('/api/feed', methods=['GET'])
def get_feed():
    department = request.args.get('department', 'CSE')
    interests_str = request.args.get('interests', '')
    
    if not articles_cache or articles_embeddings is None:
        return jsonify({"success": False, "message": "Feeds are currently initializing, please try later."}), 503

    query_text = f"department {department} interests {interests_str.replace(',', ' ')}"
    
    # Embed query
    query_embedding = model.encode(query_text, convert_to_tensor=True)
    
    # Compute cosine similarities
    with cache_lock:
        cosine_scores = util.cos_sim(query_embedding, articles_embeddings)[0]
        
        # We need to sort by score (descending)
        scored_articles = []
        for i, score in enumerate(cosine_scores):
            # score is a tensor, extract item
            val = float(score.item())
            a = dict(articles_cache[i])
            a['relevance_score'] = val
            scored_articles.append(a)

    # Sort
    scored_articles.sort(key=lambda x: x['relevance_score'], reverse=True)
    
    # Return top 20
    return jsonify({
        "success": True,
        "data": scored_articles[:20]
    })

if __name__ == '__main__':
    # Running on 5001 per requirement
    app.run(host='0.0.0.0', port=5001, debug=False)
