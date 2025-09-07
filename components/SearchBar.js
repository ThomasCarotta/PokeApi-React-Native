import React from 'react';
import { TextInput } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

const SearchBar = ({ value, onChangeText, placeholder }) => {
  return (
    <TextInput
      style={GlobalStyles.searchInput}
      placeholder={placeholder}
      value={value}
      onChangeText={onChangeText}
    />
  );
};

export default SearchBar;