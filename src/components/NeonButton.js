import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function NeonButton({ title, onPress }) {
  return (
    // TouchableOpacity é um botão padrão do React Native que perde um pouco da opacidade ao ser clicado (efeito visual padrão de clique)
    <TouchableOpacity style={styles.button} onPress={onPress}>
      <Text style={styles.text}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    // Fundo levemente translúcido/escuro
    backgroundColor: '#1E1E36',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 30,
    
    // A mágica do Neon está na borda e na sombra:
    borderWidth: 1.5,
    borderColor: '#00F0FF', // Ciano vibrante
    
    // Efeito de brilho para iOS:
    shadowColor: '#00F0FF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 15,
    
    // Efeito de brilho para Android:
    elevation: 15,
  },
  text: {
    color: '#00F0FF',
    fontSize: 16,
    fontWeight: '800',
    textTransform: 'uppercase', // Deixa tudo em letra maiúscula
    letterSpacing: 2.5, // Afasta as letras para um tom mais futurista
  }
});
