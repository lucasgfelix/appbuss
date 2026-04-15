import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Como descemos uma pasta a mais (saímos de screens para src), precisamos usar '../' para achar a pasta components
import NeonButton from '../components/NeonButton';

export default function HomeScreen({ navigation }) {
  
  const irParaPesquisa = () => {
    // Usamos a propriedade 'navigation' (injetada automaticamente pelo React Navigation) para viajar de tela!
    navigation.navigate('Pesquisa');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚌 AppBuss</Text>
      <Text style={styles.subtitle}>Próxima parada: O Futuro.</Text>
      
      <NeonButton title="Buscar Pontos" onPress={irParaPesquisa} />

      <StatusBar style="light" />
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
  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    marginBottom: 5,
    textShadowColor: 'rgba(255, 255, 255, 0.4)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  subtitle: {
    color: '#8A8AA3',
    fontSize: 16,
    marginBottom: 50,
    fontStyle: 'italic',
  },
});
