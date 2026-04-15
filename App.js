import React from 'react';

// O React Navigation usa dois componentes principais para fazer funcionar
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Importando nossas Telas (que agora moram na pasta screens)
import HomeScreen from './src/screens/HomeScreen';
import SearchScreen from './src/screens/SearchScreen';

// Criamos o nosso sistema de Rotas tipo "Pilha" (onde uma página entra sobre a outra)
const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator 
        initialRouteName="Home"
        // Cuidando do visual da barra superior do celular em todas as páginas:
        screenOptions={{
          headerStyle: { backgroundColor: '#0F0F1A' }, // Barra escura
          headerTintColor: '#00F0FF', // Botão invisível do iOS / Seta de Voltar ficam Neon
          headerTitleStyle: { fontWeight: 'bold' },
          headerShadowVisible: false // Tira aquela linha feia embaixo do menu
        }}
      >
        {/* Página 1: A Home (Desativamos o cabeçalho superior nela para ficar em tela cheia) */}
        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ headerShown: false }} 
        />
        
        {/* Página 2: Pesquisa (Aqui deixamos o cabeçalho ligado pra aparecer a Seta de Voltar) */}
        <Stack.Screen 
          name="Pesquisa" 
          component={SearchScreen} 
          options={{ title: 'Pontos Cadastrados' }} 
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
