import { StatusBar } from 'expo-status-bar';
import { TextInput, View, Text, Image  } from 'react-native';
import styles from './css/style';
import React from 'react';
import { Link } from '@react-navigation/native';

export default function App() {
  return (
    <View style={styles.container}>
      <Image source= {require("../assets/sesisenai.png")} style={styles.image}/>
      <Text>Login</Text>
      <TextInput placeholder="insira seu CPF" style={styles.input} />
      <StatusBar style="auto" />

      <Text>Senha</Text>
      
      <TextInput placeholder="insira sua senha" style={styles.input} secureTextEntry={true} />
      <StatusBar style="auto" />
      <Link href={''}>Cadastrar</Link>
      <Link href={''}>Esqueci a senha</Link> 
      <Link>Entrar</Link>
    </View>
  );
    
}