import { useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function useFavorites() {
  const [favorites, setFavorites] = useState([]);

  // Cargar favoritos al iniciar
  const loadFavorites = async () => {
    try {
      const stored = await AsyncStorage.getItem('favorites');
      if (stored) setFavorites(JSON.parse(stored));
    } catch (error) {
      console.error('Error al cargar favoritos:', error);
    }
  };

  // Guardar favoritos cada vez que cambian
  useEffect(() => {
    AsyncStorage.setItem('favorites', JSON.stringify(favorites));
  }, [favorites]);

  // Agregar o eliminar de favoritos
  const toggleFavorite = (article) => {
    setFavorites((prev) => {
      const exists = prev.find((f) => f.id === article.id);
      return exists ? prev.filter((f) => f.id !== article.id) : [...prev, article];
    });
  };

  return { favorites, toggleFavorite, loadFavorites };
}
