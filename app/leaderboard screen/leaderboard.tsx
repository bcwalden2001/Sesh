// app/leaderboard.tsx
// Author: Zac Palladino
import {View, Text, StyleSheet, Platform, FlatList} from "react-native";
import {PlayerRow} from "@/app/PlayerRanks";

export default function Leaderboard() {

    const players = [
        { rank: 1, name: "Player A", elo: 1500, color: "gold"},
        { rank: 2, name: "Player B", elo: 1400, color: "silver"},
        { rank: 3, name: "Player C", elo: 1300, color: "#CD7F32"},
        { rank: 4, name: "Player D", elo: 1200, color: "white"},
        { rank: 5, name: "Player E", elo: 1100, color: "white"},
        { rank: 6, name: "USER", elo: 1000, color: "grey"},
        { rank: 7, name: "Player G", elo: 900, color: "white"},
        { rank: 8, name: "Player H", elo: 800, color: "white"},
        { rank: 9, name: "Player I", elo: 780, color: "white"},
        { rank: 10, name: "Player J", elo: 750, color: "white"},
        { rank: 11, name: "Player K", elo: 680, color: "white"},
        { rank: 12, name: "Player L", elo: 670, color: "white"},
        { rank: 13, name: "Player M", elo: 650, color: "white"},
        { rank: 14, name: "Player N", elo: 630, color: "white"},
        { rank: 15, name: "Player O", elo: 600, color: "white"},
        { rank: 16, name: "Player P", elo: 550, color: "white"},
    ]

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Leaderboards</Text>

            <View style={styles.divider}/>

            {/* FlatList will render a PlayerRow for each player */}
            <FlatList
                data={players}
                keyExtractor={(item) => item.rank.toString()}
                renderItem={({ item }) => (
                    <PlayerRow rank={item.rank} name={item.name} elo={item.elo} color={item.color} />
                )}
                contentContainerStyle={styles.list}
            />
        </View>
    );
}


const styles = StyleSheet.create({

    container: {
        flex: 1,
        backgroundColor: "white",
        alignItems: "center",
        paddingTop: 40,
    },
    title: {
        fontSize: 40,
        fontWeight: "bold",
        fontFamily: Platform.select({
            ios: "Anta",
            android: "Anta",
            default: "Anta",
        })
    },
    divider: {
        height: 4,
        width: "100%",
        backgroundColor: "black",
        // @ts-ignore
        marginVertical: "3",
    },
    list: {
        alignItems: "center",
    }
})