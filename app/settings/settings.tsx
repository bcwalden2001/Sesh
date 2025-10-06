import React from 'react';
import {View, Text, Image, FlatList, StyleSheet} from 'react-native';
// import {DarkTheme} from "@react-navigation/native";
// import { useColorScheme} from "react-native";
// import { BungeeShade_400Regular } from "@expo-google-fonts/bungee-shade";
import { SETTINGS_DATA } from './settingsClass';

export default function RenderSettingsOptions() {
    // const scheme = useColorScheme();
    return (
        <View>
            <View style={style.titleContainer}>
                <Text style={style.titleText}>Settings</Text>
                <Image style={style.profileIcon} source={require('../../assets/icons/profile-icon.png')} />
            </View>

            <FlatList
                data={SETTINGS_DATA}
                keyExtractor={(item) => item.id}
                scrollEnabled={false}
                renderItem={({ item }) => (
                <View style={style.itemContent}>
                    <Text style={style.itemText}>{item.value}</Text>
                    <Image source={require('../../assets/icons/right-arrow.png')}
                           style={style.rightArrowIcon}
                    />
                </View>
                )}/>
        </View>
    );
}

const style = StyleSheet.create({
    titleContainer: {
        alignItems: "center",
        borderBottomWidth: 3,
        borderColor: "black",
        paddingVertical: 10,
        position: "relative"
    },
    profileIcon: {
        position: 'absolute',
        left: 25,
        top: 15
    },
    titleText: {
        fontSize: 40,
        marginTop: 40
    },
    itemContainer: {
        //Box surrounding settings text and arrow -> add highlighting on press later
    },
    itemContent: {
        flexDirection: 'row',
        alignItems: "center",
        justifyContent: "space-between",
        padding: 20
    },
    itemText: {
        fontSize: 27,
    },
    rightArrowIcon: {
        resizeMode: "contain"
    }
})