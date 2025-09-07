import React from 'react';
import { View, Text } from 'react-native';
import { GlobalStyles } from '../styles/GlobalStyles';

const ErrorMessage = ({ error, message }) => {
  return (
    <View style={GlobalStyles.centerContainer}>
      <Text style={GlobalStyles.errorText}>Error: {error}</Text>
      <Text style={GlobalStyles.instructionText}>{message}</Text>
    </View>
  );
};

export default ErrorMessage;