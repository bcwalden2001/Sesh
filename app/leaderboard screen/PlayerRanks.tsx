import { View, Text, StyleSheet } from "react-native";

export function PlayerRow({ rank, name, elo, color, }: {
    rank: number;
    name: string;
    elo: number;
    color: string;
}) {
    return (
        <View style={[styles.oval, {backgroundColor: color}]}>

            <View style={styles.leftSide}>
                <Text style={styles.rank}>{rank}</Text>
                <Text style={styles.name}>{name}</Text>
            </View>

            {/* Right side: ELO */}
            <Text style={styles.elo}>ELO {elo}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    oval: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        borderRadius: 30,
        paddingVertical: 15,
        paddingHorizontal: 20,
        marginVertical: 2,
        width: "90%",
        borderStyle: "solid",
        borderWidth: 1,
    },
    leftSide: {
        flexDirection: "row",
        alignItems: "center",
    },
    rank: {
        fontWeight: "700",
        marginRight: 8,
    },
    name: {
        fontSize: 16,
    },
    elo: {
        fontSize: 14,
        fontWeight: "600",
    },
});
