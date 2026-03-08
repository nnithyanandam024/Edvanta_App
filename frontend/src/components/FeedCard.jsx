import React from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Linking, Alert } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { formatDistanceToNow } from 'date-fns';

const { height, width } = Dimensions.get('window');
const ITEM_HEIGHT = height - 80; // approximate tab bar height deduction

export default function FeedCard({ article, onBookmark }) {
  const getGradientColors = (category) => {
    switch (category) {
      case 'hackathons': return ['#1A2980', '#26D0CE'];
      case 'tech_news': return ['#4ca1af', '#c4e0e5'];
      case 'ai_news': return ['#8E2DE2', '#4A00E0'];
      default: return ['#232526', '#414345'];
    }
  };

  const handlePress = () => {
    if (article.link) {
      Linking.openURL(article.link).catch(err => console.error("Couldn't load page", err));
    }
  };

  const handleLongPress = () => {
    Alert.alert(
      "Options",
      "What would you like to do?",
      [
        { text: "Open in Browser", onPress: handlePress },
        { text: "Save Bookmark", onPress: () => onBookmark(article) },
        { text: "Cancel", style: "cancel" }
      ]
    );
  };

  return (
    <View style={styles.cardContainer}>
      <LinearGradient
        colors={getGradientColors(article.category)}
        style={styles.backgroundGrad}
        start={{x: 0, y: 0}} end={{x: 1, y: 1}}
      />
      <View style={styles.overlay} />
      
      <TouchableOpacity 
        style={styles.contentArea} 
        activeOpacity={0.9} 
        onLongPress={handleLongPress}
        onPress={handlePress}
      >
        <View style={styles.chip}>
          <Text style={styles.chipText}>{article.category.replace('_', ' ').toUpperCase()}</Text>
        </View>

        <Text style={styles.title} numberOfLines={4}>{article.title}</Text>
        <Text style={styles.description} numberOfLines={6}>{article.description}</Text>
        
        <View style={styles.footer}>
          <Text style={styles.source}>{article.source}</Text>
          <Text style={styles.time}>{article.published ? formatDistanceToNow(new Date(article.published)) + ' ago' : ''}</Text>
        </View>
        <TouchableOpacity style={styles.bookmarkBtn} onPress={() => onBookmark(article)}>
          <Text style={styles.bookmarkText}>Save</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    height: ITEM_HEIGHT,
    width: width,
    backgroundColor: '#111',
    position: 'relative'
  },
  backgroundGrad: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.6
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.5)' // darkening overlay for text readability
  },
  contentArea: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '55%',
    padding: 24,
    justifyContent: 'flex-end',
    paddingBottom: 40
  },
  chip: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    marginBottom: 16
  },
  chipText: {
    color: '#FFF',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1
  },
  title: {
    color: '#FFF',
    fontSize: 28,
    fontWeight: 'bold',
    fontFamily: 'Playfair Display', // assuming installed or fallback to serif
    marginBottom: 12,
    lineHeight: 34
  },
  description: {
    color: '#DDD',
    fontSize: 14,
    fontFamily: 'monospace', // fallback for DM Mono constraint from instructions
    lineHeight: 22,
    marginBottom: 20
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.2)',
    paddingTop: 16
  },
  source: {
    color: '#AAA',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  time: {
    color: '#888',
    fontSize: 12
  },
  bookmarkBtn: {
    position: 'absolute',
    top: -100, // placing it visually above the text block
    right: 24,
    backgroundColor: 'rgba(255,255,255,0.9)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20
  },
  bookmarkText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12
  }
});
