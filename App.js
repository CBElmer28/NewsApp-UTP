import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, ActivityIndicator, StyleSheet } from 'react-native';
import ArticleCard from './src/components/ArticleCard';
import useFavorites from './src/components/UseFavorites';

export default function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [showOnlyFavorites, setShowOnlyFavorites] = useState(false);

  const { favorites, toggleFavorite, loadFavorites } = useFavorites();

  // Cargar artículos desde API
  const fetchArticles = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://api.sampleapis.com/futurama/episodes'); // API de ejemplo
      const data = await response.json();
      setArticles(data.slice(0, 10));
      setLastUpdate(new Date().toLocaleString());
    } catch (err) {
      setError('Error al cargar noticias. Verifica tu conexión.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchArticles();
    loadFavorites();
  }, []);

  // Filtrar artículos 
  const displayedArticles = showOnlyFavorites
    ? articles.filter((a) => favorites.some((f) => f.id === a.id))
    : articles;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>📰 Noticias UTP</Text>

      {/* Botones superiores */}
      <View style={styles.actions}>
        <TouchableOpacity style={styles.button} onPress={fetchArticles}>
          <Text style={styles.buttonText}>🔄 Refrescar</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, showOnlyFavorites && styles.activeButton]}
          onPress={() => setShowOnlyFavorites(!showOnlyFavorites)}
        >
          <Text style={styles.buttonText}>
            {showOnlyFavorites ? '📃 Ver todos' : '⭐ Solo favoritos'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Indicadores de estado */}
      {loading && <ActivityIndicator size="large" color="#007AFF" style={{ marginTop: 30 }} />}
      {error && <Text style={styles.error}>{error}</Text>}
      {!loading && !error && displayedArticles.length === 0 && (
        <Text style={styles.empty}>No hay artículos para mostrar.</Text>
      )}

      {/* Lista de artículos */}
      <FlatList
        data={displayedArticles}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <ArticleCard
            article={item}
            isFavorite={favorites.some((f) => f.id === item.id)}
            toggleFavorite={() => toggleFavorite(item)}
          />
        )}
      />

      {/* Fecha y hora de actualización */}
      {lastUpdate && (
        <Text style={styles.updateText}>Última actualización: {lastUpdate}</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f8f9fa', padding: 16 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#007AFF',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  activeButton: {
    backgroundColor: '#34C759',
  },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  empty: { textAlign: 'center', marginTop: 20, color: '#666' },
  error: { color: 'red', textAlign: 'center', marginVertical: 10 },
  updateText: { textAlign: 'center', marginTop: 15, color: '#555' },
});
