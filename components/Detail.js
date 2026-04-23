import React, { useState } from "react";
import { Text, View, Image, SafeAreaView, TouchableOpacity, SafeAreaViewBase} from "react-native";
//import { SafeAreaView } from "react-native-safe-area-context";
import styles from "../assets/styles";
import { pokemonColors } from "../store/action";
import About from "./reusable/about";
import Stats from "./reusable/baseStats";
import Moves from "./reusable/moves";
import { useTranslation } from "react-i18next";
import { Ionicons } from "@expo/vector-icons";

export default function Detail({ navigation, route }) {
    const item = route.params
    const [menu, setMenu] = useState("About")
     // a variável t irá sinalizar a tradução 
        const {t, i18n} = useTranslation();

    const pokemonColor = pokemonColors[item.type];
    const bgStyles = { ...styles.container, backgroundColor: pokemonColor };

    const listMenuInfo = [
        {
            option: t("About")
        },
        {
            option: t("Base Stats")
        },
        {
            option: t("Moves")
        },
    ]

    const setMenuOption = menu => {
        return setMenu(menu)
    }

    const btnActive = {
        color: pokemonColor,
    }

    // navegar para o próximo pokemon (next id)

                const goToNextPokemon = async () => {
                
            try {
                const nextId = item.id + 1;
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nextId}`);
                const data = await response.json();

                const newPokemon = {
                id: data.id,
                name: data.name,
                imgUrl: data.sprites.front_default,
                type: data.types[0].type.name,
                types: data.types,
                stats: data.stats,
                moves: data.moves,
                abilities: data.abilities,
                height: data.height,
                weight: data.weight,
                species: data.species.name
                };

                navigation.push("Detail", newPokemon);

            } catch (error) {
                console.log("Erro:", error);
            }
            };

    // navegar para o anterior

    const goToPreviousPokemon = async () => {
    try {
        if (item.id === 1) return; // evita ir antes do primeiro Pokémon

        const prevId = item.id - 1;
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${prevId}`);
        const data = await response.json();

        const newPokemon = {
            id: data.id,
            name: data.name,
            imgUrl: data.sprites.front_default,
            type: data.types[0].type.name,
            types: data.types,
            stats: data.stats,
            moves: data.moves,
            abilities: data.abilities,
            height: data.height,
            weight: data.weight,
            species: data.species.name
        };

        navigation.push("Detail", newPokemon);

    } catch (error) {
        console.log("Erro:", error);
    }
};


    return (

        <SafeAreaView style={bgStyles}>
            <Text style={styles.text__titleDetail}>{item.name}</Text>
            <View style={{
                flexDirection: "row",
                justifyContent: "space-between"
            }}>
            
    {/* Botão de voltar à tela home */}
            <TouchableOpacity
            onPress={() => navigation.navigate("Home")}
            style={{
                position:"absolute",
                flexDirection: "row",
                top: -100,   // distância do topo
                right: 20, // distância da direita
                alignItems: "center",
                backgroundColor: "#e3350d", // vermelho pokedex
                padding: 10,
                borderRadius: 80,
                alignSelf: "center",
                marginTop: 20,
                elevation: 6,
            }}
            >
            {/* Bolinha estilo Pokébola */}
            <View
                style={{
                width: 30,
                height: 30,
                borderRadius: 15,
                backgroundColor: "#e3350d",
                justifyContent: "center",
                alignItems: "center",
                
                }}
            >
                <Ionicons name="home" size={16} color="#fff" />
                {/* <Text size={10} color="#fff"> Voltar </Text> */}
            </View>

            </TouchableOpacity>

            <View style={{
                    position: "absolute",
                    bottom: 30,
                    width: "100%",
                    flexDirection: "row",
                    justifyContent: "space-between",
                    paddingHorizontal: 20
                    }}>

    {/* Botão próximo */}
                    <TouchableOpacity
                        onPress={goToNextPokemon}
                        style={{
                        position:"absolute",
                        flexDirection: "row",
                        top: 50,   // distância do topo
                        right: 20, // distância da direita
                        backgroundColor: "#1c6d1f",
                        width: 45,
                        height: 45,
                        borderRadius: 22,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 5
                        }}
                    >
                        <Ionicons name="arrow-forward" size={20} color="#fff" />
                    </TouchableOpacity>

                    {/* Botão anterior */}
                <TouchableOpacity
                    onPress={goToPreviousPokemon}
                    style={{
                        position: "absolute",
                        flexDirection: "row",
                        top: 120,
                        right: 20,
                        backgroundColor: "#6d1c1c",
                        width: 45,
                        height: 45,
                        borderRadius: 22,
                        justifyContent: "center",
                        alignItems: "center",
                        elevation: 5
                    }}
                >
                    <Ionicons name="arrow-back" size={20} color="#fff" />
                </TouchableOpacity>

                    </View>

                <View style={{ flexDirection: "row", flexWrap: "wrap", marginLeft: 20, marginRight: 30 }}>
                    {item.types ?
                        item.types.map((type, idx) => {
                            return (
                                <View key={idx} style={{ backgroundColor: "#fff", opacity: .2, borderRadius: 15, alignSelf: "baseline", margin: 5 }}>
                                    <Text style={{ color: "black", padding: 5, opacity: 1, fontWeight: "bold", fontSize: 20, marginLeft: 10, marginRight: 10 }}>{t(type.type.name)}</Text>
                                </View>
                            )
                        })
                        : <View></View>}

                </View>
                <View style={{ paddingRight: 20 }}>
                    <Text style={{ color: "#fff", opacity: .8, fontWeight: "bold", fontSize: 40, }}>
                        #{`${item.id}`.padStart(3, 0)}
                    </Text>
                </View>
            </View>
            <View style={{
                alignItems: "center",
                elevation: 5,
            }}>
                <Image
                    style={styles.detail__imagePokemon}
                    source={{ uri: item.imgUrl }}
                />
            </View>
            <View style={styles.container__moves}>
                <SafeAreaView style={styles.detail__containerInfo}>
                    <View style={styles.detail__listTab}>
                        {
                            listMenuInfo.map(e => {
                                return (
                                    <TouchableOpacity key={e.option} style={[styles.detail__btnTab, menu === e.option && { borderBottomWidth: 1, borderBottomColor: pokemonColor }]}
                                        onPress={() => setMenuOption(e.option)}
                                    >
                                        <Text style={[styles.detail__textTab, menu === e.option && btnActive]}>{e.option}</Text>
                                    </TouchableOpacity>
                                )
                            })
                        }
                    </View>
                    <View>
                        <View style={{ paddingBottom: 80 }}>
                            {menu === t("Moves") ?
                                <Moves item={item}></Moves> : <View></View>
                            }

                            {menu === t("About") ?
                                <About item={item}></About> : <View></View>
                            }

                            {menu === t("Base Stats") ?
                                <Stats item={item}></Stats> : <View></View>
                            }
                        </View>               
                    </View>
                </SafeAreaView>
            </View>
        </SafeAreaView>
    )
}