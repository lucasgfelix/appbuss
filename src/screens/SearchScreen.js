import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function SearchScreen() {
  return (
    <View style={styles.container}>
      {/* Aqui testaremos o React State na proxima lição antes de plugar na SPTrans */}
      <Text style={styles.text}>Aqui entrará o mapa virtual e a API 🔮</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#00F0FF',
    fontSize: 18,
    fontWeight: '600'
  }
});
