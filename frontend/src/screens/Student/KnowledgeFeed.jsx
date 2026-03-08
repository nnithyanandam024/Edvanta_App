import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ActivityIndicator, Dimensions, Text } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import FeedCard from '../../components/FeedCard';

const { height } = Dimensions.get('window');
const ITEM_HEIGHT = height - 80; // should match FeedCard approx

export default function KnowledgeFeed() {
  const [feedData, setFeedData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Example Student
  const studentId = '654321098765432109876543';

  useEffect(() => {
    fetchFeed();
  }, []);

  const fetchFeed = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(`http://10.0.2.2:5000/api/feed?studentId=${studentId}`);
      if (res.data?.success) {
        setFeedData(res.data.data);
      } else {
        setError('Failed to load feed.');
      }
    } catch (err) {
      console.error(err);
      setError('AI Service is initializing or unreachable. Try again shortly.');
    }
    setLoading(false);
  };

  const handleBookmark = async (article) => {
    try {
      const existing = await AsyncStorage.getItem(`bookmarks_${studentId}`);
      let bookmarks = existing ? JSON.parse(existing) : [];
      // Prevent duplicates
      if (!bookmarks.find(b => b.link === article.link)) {
        bookmarks.push(article);
        await AsyncStorage.setItem(`bookmarks_${studentId}`, JSON.stringify(bookmarks));
        // Simple visual feedback could be a toast here
      }
    } catch (e) {
      console.error('Error saving bookmark', e);
    }
  };

  if (loading && feedData.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color="#FFF" />
        <Text style={styles.loadingText}>Curating your feed...</Text>
      </View>
    );
  }

  if (error && feedData.length === 0) {
    return (
       <View style={[styles.container, styles.center]}>
         <Text style={styles.errorText}>{error}</Text>
       </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlashList
        data={feedData}
        renderItem={({ item }) => <FeedCard article={item} onBookmark={handleBookmark} />}
        keyExtractor={(_, index) => index.toString()}
        estimatedItemSize={ITEM_HEIGHT}
        pagingEnabled
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  center: { justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#888', marginTop: 16 },
  errorText: { color: '#FF3B30', textAlign: 'center', paddingHorizontal: 20 }
});
