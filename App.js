import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View, Button, FlatList, TextInput } from 'react-native';

export default function App() {

  const [nome, setNome] = useState('')


  const minhaLista = [
    {id: 1, nome: 'João', cpf: '000.000.000-00'},
    {id: 2, nome: 'Maria', cpf: '032.000.000-00'},
    {id: 3, nome: 'Pedro', cpf: '005.200.000-00'},
  ]

  return (

    
    <View style={styles.container}>

      <Text>Meus contatos</Text>

      <TextInput
        placeholder='Digite seu nome'
        value=''
        onChangeText={setNome}
      />

      <FlatList
        data={minhaLista}
        keyExtractor={item => item.id.toString()}
        renderItem={({item, index}) => <Text>{item.nome}</Text>}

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
  },
});
