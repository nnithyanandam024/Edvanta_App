import React, { useState, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Linking, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native'; // Assumes usage within React Navigation

export default function BookmarksFeed() {
  const [bookmarks, setBookmarks] = useState([]);
  
  const studentId = '654321098765432109876543'; // same dummy id

  useFocusEffect(
    useCallback(() => {
      loadBookmarks();
    }, [])
  );

  const loadBookmarks = async () => {
    try {
      const data = await AsyncStorage.getItem(`bookmarks_${studentId}`);
      if (data) {
        setBookmarks(JSON.parse(data));
      }
    } catch (e) {
      console.error(e);
    }
  };

  const removeBookmark = async (link) => {
    try {
      const updated = bookmarks.filter(b => b.link !== link);
      setBookmarks(updated);
      await AsyncStorage.setItem(`bookmarks_${studentId}`, JSON.stringify(updated));
    } catch (e) {
      console.error(e);
    }
  };

  const handlePress = (article) => {
    if (article.link) {
       Linking.openURL(article.link);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity 
      style={styles.card} 
      onPress={() => handlePress(item)}
      onLongPress={() => {
        Alert.alert("Remove Bookmark", "Delete this item?", [
           { text: "Cancel", style: "cancel" },
           { text: "Delete", onPress: () => removeBookmark(item.link), style: "destructive"}
        ])
      }}
    >
      <View style={styles.chip}><Text style={styles.chipText}>{item.category}</Text></View>
      <Text style={styles.title} numberOfLines={2}>{item.title}</Text>
      <Text style={styles.source}>{item.source}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>Saved Articles</Text>
      <FlatList
        data={bookmarks}
        renderItem={renderItem}
        keyExtractor={item => item.link}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.emptyText}>No bookmarks saved yet.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#111' },
  header: { fontSize: 24, fontWeight: 'bold', color: '#FFF', padding: 20 },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: { backgroundColor: '#222', padding: 16, borderRadius: 8, marginBottom: 12 },
  chip: { alignSelf: 'flex-start', backgroundColor: '#333', paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4, marginBottom: 8 },
  chipText: { color: '#FFF', fontSize: 10, textTransform: 'uppercase' },
  title: { color: '#FFF', fontSize: 16, fontWeight: 'bold', marginBottom: 8, lineHeight: 22 },
  source: { color: '#888', fontSize: 12 },
  emptyText: { color: '#666', textAlign: 'center', marginTop: 50 }
});
