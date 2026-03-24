import { useEffect, useState } from 'react'
import { StyleSheet, Text, View, Button, FlatList, TextInput } from 'react-native';

export default function App() {

  const [dados, setDados] = useState([])
  const [loading, setLoading] = useState(true)

  const buscarDados = async () =>{  
    try {
      const resposta = await fetch('https://jsonplaceholder.typicode.com/posts')
      const dados = await resposta.json()
      setDados(dados)
    } catch (erro) {
      console.error('Erro ao buscar dados:', erro)
    }finally{
      setLoading(false)
    }
  }

  useEffect(() => {

    buscarDados()

  }, [])

  if (loading){
    return(
      <View style={styles.container}>
        <Text>Carregando...</Text>
      </View>
    )
  }

  return( 
    <View style={styles.container}>
      <FlatList
      data={dados}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <View style={styles.card}> 
          <Text style={styles.titulo}>{item.title}</Text>
          <Text>{item.body}</Text>
        </View>
      )}
      />
    </View>
  )


  
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 20,
    paddingHorizontal: 10,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    backgroundColor: '#f2f2f2',
    padding: 10,
    marginTop: 10,
    borderRadius: 5
  },
  titulo: {
    fontWeight: 'bold',
    marginBottom: 10
  },
})


