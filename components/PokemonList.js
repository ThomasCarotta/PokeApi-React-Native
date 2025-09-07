import React, { useState, useEffect, useMemo } from 'react';
import {
  View,
  Text,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StatusBar
} from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';
import LoadingIndicator from './LoadingIndicator';
import ErrorMessage from './ErrorMessage';
import SearchBar from './SearchBar';

const PokemonList = () => {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Función para obtener los datos de la API
  const fetchPokemon = async () => {
    try {
      setError(null);
      const response = await fetch('https://pokeapi.co/api/v2/pokemon?limit=50');
      
      if (!response.ok) {
        throw new Error(`Error HTTP: ${response.status}`);
      }
      
      const data = await response.json();
      setPokemon(data.results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  // Carga inicial con useEffect
  useEffect(() => {
    fetchPokemon();
  }, []);

  // Filtrar Pokémon según la búsqueda con useMemo para optimización
  const filteredPokemon = useMemo(() => {
    if (searchQuery.trim() === '') {
      return pokemon;
    } else {
      return pokemon.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
  }, [pokemon, searchQuery]);

  // Manejar el pull-to-refresh
  const onRefresh = () => {
    setRefreshing(true);
    fetchPokemon();
  };

  // Renderizar cada item de la lista
  const renderItem = ({ item }) => (
    <View style={GlobalStyles.item}>
      <Text style={GlobalStyles.title}>{item.name}</Text>
    </View>
  );

  // Mostrar estado de carga inicial
  if (loading) {
    return (
      <SafeAreaView style={GlobalStyles.container}>
        <LoadingIndicator />
      </SafeAreaView>
    );
  }

  // Mostrar error
  if (error) {
    return (
      <SafeAreaView style={GlobalStyles.container}>
        <ErrorMessage 
          error={error} 
          message="Desliza hacia abajo para reintentar" 
        />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={GlobalStyles.container}>
      <SearchBar
        value={searchQuery}
        onChangeText={setSearchQuery}
        placeholder="Buscar Pokémon..."
      />
      
      {filteredPokemon.length === 0 ? (
        <View style={GlobalStyles.centerContainer}>
          <Text style={GlobalStyles.noResultsText}>No se encontraron resultados</Text>
        </View>
      ) : (
        <FlatList
          data={filteredPokemon}
          renderItem={renderItem}
          keyExtractor={item => item.name}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
            />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default PokemonList;