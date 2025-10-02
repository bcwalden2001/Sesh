import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
// import { BungeeShade_400Regular } from "@expo-google-fonts/bungee-shade";
// import { SafeAreaView } from 'react-native-safe-area-context';
import { SETTINGS_DATA } from './settings';

export default function Index() {
    return (
        <View style={{flex: 1, backgroundColor: '#fff'}}>
            <View style={style.title_Container}>
                <Text style={style.title_Text}>Settings</Text>
            </View>

            <FlatList
                data={SETTINGS_DATA}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                    <View style={style.flatListItem_Container}>
                        <Text style={style.flatListItem_Text}>{item.value}</Text>
                    </View>
                )}/>
        </View>
    );
}

const style = StyleSheet.create({
    title_Container: {
        alignItems: "center",
        borderBottomWidth: 2,
        borderColor: "black"
    },
    title_Text: {
        fontSize: 50,
        paddingBottom: 5
    },
    flatListItem_Container: {
        paddingTop: 30,
        paddingLeft: 15

    },
    flatListItem_Text: {
        fontSize: 30,
    },
})