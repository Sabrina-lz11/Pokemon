import React, { useEffect } from "react"
import { Text,Image, View, Button, FlatList, ListFooterComponent, TouchableOpacity } from "react-native"
import { useDispatch, useSelector } from "react-redux"
import styles from "../assets/styles"
import { fetchPokemons } from "../store/action"
import PokemonCard from "./reusable/card"
import { useTranslation } from "react-i18next"

// Componente principal Home
export default function Home({ navigation }) {
    // useDispatch é usado para despachar ações para o store do Redux
    const dispatch = useDispatch()

    // useSelector é usado para acessar o estado do Redux
    const pokemons = useSelector(state => state.pokemons)
    const loading = useSelector(state => state.loading)
    const next = useSelector(state => state.next)

    // a variável t irá sinalizar a tradução 
            const {t, i18n} = useTranslation();

    // useEffect é usado para executar efeitos colaterais, como buscar dados
    useEffect(() => {
        const fetchData = async () => {
          // Despacha a ação fetchPokemons com o próximo conjunto de dados
          await dispatch(fetchPokemons(next));
        };
      
        // Chama a função fetchData quando o componente é montado
        fetchData();
      }, []);

    return (
        // View principal do componente
        <View style={styles.container}>
            <Image source={require('./../assets/logo.webp')} style={styles.logo}></Image>
           
            <FlatList
                data={pokemons} // Dados da lista
                numColumns={2} // Número de colunas
                showsVerticalScrollIndicator={false} // Esconde a barra de rolagem vertical
                keyExtractor={(pokemon) => String(pokemon.id)} // Chave única para cada item
                renderItem={({ item }) => <PokemonCard pokemon={item} />} // Renderiza cada item usando o componente PokemonCard
                contentContainerStyle={styles.flatListContentContainer} // Estilo do container da lista

            ListFooterComponent={
  <View style={{ paddingVertical: 30 }}>
    <TouchableOpacity
      onPress={() => dispatch(fetchPokemons(next))}
      activeOpacity={0.8}
      style={{
        alignSelf: "center",
        borderRadius: 40,
        overflow: "hidden",
        // elevation: 5
      }}
    >
      <View
        style={{
          width: 150,
          height: 70,
          justifyContent: "center",
          borderWidth: 4,        // espessura da borda
          borderColor: "black",  // cor da borda
          borderRadius: 35,
          zIndex: 10 // força a borda aparecer por cima
        }}
      >
        {/* Parte vermelha */}
        <View style={{
          position: "absolute",
          top: 0,
          width: "100%",
          height: "50%",
          backgroundColor: "#e3350d"
        }} />

        {/* Parte branca */}
        <View style={{
          position: "absolute",
          bottom: 0,
          width: "100%",
          height: "50%",
          backgroundColor: "#fff"
        }} />

        {/* Linha preta */}
        <View style={{
          position: "absolute",
          width: "100%",
          height: 4,
          backgroundColor: "#000",
          top: "50%"
        }} />

        {/* Botão central */}
        <View style={{
          position: "absolute",
          alignSelf: "center",
          width: 20,
          height: 20,
          borderRadius: 10,
          backgroundColor: "#fff",
          borderWidth: 3,
          borderColor: "#000",
          zIndex: 2
        }} />

        {/* Texto */}
        <Text style={{
          textAlign: "center",
          fontWeight: "bold",
          color: "#000",
          zIndex: 3
        }}>
          {t("Show More")}
        </Text>
      </View>
    </TouchableOpacity>
  </View>
    }
/>
    
        </View>
    )
}
/*
Explicação das Funcionalidades:
Importações:
React e Hooks: Importa useEffect do React para gerenciar efeitos colaterais.
Componentes do React Native: Importa componentes como Text, View, Button e FlatList para construir a interface.
Redux: Importa useDispatch e useSelector do Redux para gerenciar o estado global.
Estilos e Ações: Importa estilos personalizados de ../assets/styles e a ação fetchPokemons de ../store/action.
Componente Reutilizável: Importa o componente PokemonCard para exibir cada Pokémon.
Componente Principal:
Home: Define o componente Home que recebe navigation como prop.
Estado do Redux:
dispatch: Usa useDispatch para despachar ações.
pokemons, loading, next: Usa useSelector para acessar o estado do Redux.
Efeito Colateral:
useEffect: Executa a função fetchData quando o componente é montado, que despacha a ação fetchPokemons para buscar dados.
Renderização:
View Principal: Contém o título e a lista de Pokémons.
FlatList: Exibe a lista de Pokémons em duas colunas, sem barra de rolagem vertical, e usa PokemonCard para renderizar cada item.
Botão “Show More”: Despacha a ação fetchPokemons para carregar mais Pokémons quando clicado.
*/