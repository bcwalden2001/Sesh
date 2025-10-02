import React from "react";
import {View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMatches } from "./context/MatchesContext";
import HostButton from "./components/HostButton";

export default function MatchesLobby() {
    const router = useRouter();
    const { matches } = useMatches();

    const handleConfirm = (matchId: string) => {
        // @ts-ignore
        router.push(`/matches-screen/confirm/${matchId}`);
    };

    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">
            <Text className="text-2xl font-bold mb-6">Active Matches</Text>

            <FlatList
                data={matches}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const isFull = item.players.length >= item.maxPlayers;

                    return (
                        <View className="mb-3">
                            <HostButton
                                label={`${item.name} (${item.difficulty}) - ${item.privacy} | Players: ${item.players.length}/${item.maxPlayers}`}
                                selected={false}
                                onPress={() => handleConfirm(item.id)}
                                icon={
                                    isFull ? (
                                        <MaterialCommunityIcons
                                            name="eye-outline"
                                            size={20}
                                            color="white"
                                        />
                                    ) : undefined
                                }
                                // Apply red if full, green if not
                                extraClass={isFull ? "bg-red-500" : "bg-green-500"}
                            />
                        </View>
                    );
                }}
                ListEmptyComponent={
                    <Text className="text-center text-gray-500 mt-4">
                        No matches yet. Host one!
                    </Text>
                }
            />

            <View className="mt-6">
                <HostButton
                    label="Host a Match"
                    selected
                    onPress={() => router.push("/matches-screen/host")}
                />
            </View>
        </SafeAreaView>
    );
}
