import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';

export default function App() {

  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = () => {
    alert(`Email: ${email}\nSenha: ${senha}`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}> Login </Text>
      <Text style={styles.subtitle}> Entrar para continuar </Text>

      <TextInput
        style={styles.input}
        placeholder="email"
        placeholderTextColor="#888"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="senha"
        placeholderTextColor="#888"
        secureTextEntry
        value={senha}
        onChangeText={setSenha}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
      >
        <Text style={styles.buttonText}> Entrar </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1e1e2f',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  title: {
    fontSize: 20,
    color: '#fff',
    fontWeight: '700',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 16,
    color: '#bbb',
    fontWeight: '700',
    marginBottom: 24,
  },

  input: {
    width: '100%',
    backgroundColor: '#2a2a3d',
    borderRadius: 10,
    color: '#fff',
    fontSize: 16,
    marginBottom: 16,
    padding: 12,
  },

  button: {
    width: '100%',
    backgroundColor: '#2a2a3d',
    borderRadius: 15,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: 8,
  },

  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
