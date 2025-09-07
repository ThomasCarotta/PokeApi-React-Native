import React from 'react';
import { StatusBar } from 'expo-status-bar';
import PokemonList from './components/PokemonList';

export default function App() {
  return (
    <>
      <StatusBar style="auto" />
      <PokemonList />
    </>
  );
}