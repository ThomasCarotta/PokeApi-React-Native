import React from 'react';
import { View, ActivityIndicator } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

const LoadingIndicator = () => {
  return (
    <View style={GlobalStyles.centerContainer}>
      <ActivityIndicator size="large" color="#0000ff" />
    </View>
  );
};

export default LoadingIndicator;