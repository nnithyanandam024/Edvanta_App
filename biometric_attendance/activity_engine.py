from flask import Flask, request, jsonify
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import json

app = Flask(__name__)

# Mocked DB. In reality, load from external JSON or DB
ACTIVITY_BANK = [
    {"id": "a1", "type": "code", "title": "Two Sum on LeetCode", "url": "https://leetcode.com/problems/two-sum", "tags": "Algorithms, Data Structures, Array, Python, C++, Java", "estimatedMinutes": 15, "difficulty": 1},
    {"id": "a2", "type": "read", "title": "React Native Reanimated Basics", "url": "https://docs.swmansion.com/react-native-reanimated", "tags": "Mobile, React Native, UI, Frontend, Animations", "estimatedMinutes": 10, "difficulty": 2},
    {"id": "a3", "type": "quiz", "title": "System Design: Load Balancers", "url": "https://example.com/quiz/load-balancers", "tags": "System Design, Backend, Networking, Architecture", "estimatedMinutes": 8, "difficulty": 3},
    {"id": "a4", "type": "task", "title": "Setup basic Express server with MongoDB", "url": "https://expressjs.com/en/starter/hello-world.html", "tags": "Node.js, Express, Backend, Database", "estimatedMinutes": 20, "difficulty": 2},
    {"id": "a5", "type": "read", "title": "Understanding Python Decorators", "url": "https://realpython.com/primer-on-python-decorators/", "tags": "Python, Advanced, Backend, Scripts", "estimatedMinutes": 15, "difficulty": 2},
    {"id": "a6", "type": "code", "title": "Reverse Linked List", "url": "https://leetcode.com/problems/reverse-linked-list/", "tags": "Algorithms, Data Structures, Linked List", "estimatedMinutes": 15, "difficulty": 1},
]

# Precompute TF-IDF for bank
vectorizer = TfidfVectorizer()
docs = [item['tags'] + " " + item['title'] for item in ACTIVITY_BANK]
if docs:
    tfidf_matrix = vectorizer.fit_transform(docs)

@app.route('/api/activities/suggest', methods=['POST'])
def suggest_activities():
    data = request.json
    if not data:
        return jsonify({"success": False, "message": "Missing JSON body"}), 400

    student_id = data.get('studentId', '')
    department = data.get('department', '')
    interests = data.get('interests', '')
    perf_score = data.get('performanceScore', 70)
    avail_min = data.get('availableMinutes', 30)

    # Simple text query matching
    query_text = f"{department} {interests}"
    query_vec = vectorizer.transform([query_text])
    
    similarities = cosine_similarity(query_vec, tfidf_matrix).flatten()
    
    # Filter by time constraint
    results = []
    for idx, sim in enumerate(similarities):
        activity = ACTIVITY_BANK[idx]
        if activity['estimatedMinutes'] <= avail_min:
            # Boost score slightly based on similarity
            act_copy = dict(activity)
            act_copy['score'] = float(sim)
            results.append(act_copy)
    
    # Sort and return top 5
    results.sort(key=lambda x: x['score'], reverse=True)
    
    return jsonify({
        "success": True,
        "data": results[:5]
    })

if __name__ == '__main__':
    # Can run alongside feed_service if imported properly, or run on 5002.
    # The prompt implies a single Python service, so I will bind this to 5002 to avoid port collision.
    app.run(host='0.0.0.0', port=5002, debug=False)
