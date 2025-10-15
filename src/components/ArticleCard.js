import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function ArticleCard({ article, isFavorite, toggleFavorite }) {
  return (
    <View style={[styles.card, isFavorite && styles.favoriteCard]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{article.title}</Text>
        <Text style={styles.subtitle}>{article.desc || 'Sin descripción'}</Text>
      </View>

      <TouchableOpacity onPress={toggleFavorite}>
        <Text style={styles.icon}>{isFavorite ? '💛' : '🤍'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  favoriteCard: {
    backgroundColor: '#fff8dc',
  },
  title: { fontWeight: 'bold', fontSize: 16, marginBottom: 4 },
  subtitle: { fontSize: 13, color: '#555' },
  icon: { fontSize: 24, marginLeft: 10 },
});
