
import React, { useState } from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';
import { Button } from './src/components/button';

export default function App() {
  const [contador, setContador] = useState(0);

  return (
    //view -- div
    //text -- p
    <View style={styles.container}>
      <Text style={styles.titulo}>Meu Primeiro App com React Native!</Text>
      <Text style={styles.contador}>Contador: {contador}</Text>
      <Button title = "Adicionar +1"
        onPress={() => setContador(contador + 1)}
        />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  contador: {
    fontSize: 20,
    marginBottom: 10,
  },
});

