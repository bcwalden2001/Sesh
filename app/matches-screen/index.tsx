// matches-screen/index.tsx
// This is the main matches lobby screen that displays all available matches
// Users can view active matches and choose to join them or host a new one

import React from "react";
import {View, Text, FlatList } from "react-native";
import { useRouter } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMatches } from "./context/MatchesContext";
import HostButton from "./components/HostButton";

export default function MatchesLobby() {
    const router = useRouter();
    const { matches } = useMatches(); // Get matches data from context

    // Navigate to confirmation screen when user taps a match
    const handleConfirm = (matchId: string) => {
        // @ts-ignore - TypeScript warning for dynamic route navigation
        router.push(`/matches-screen/confirm/${matchId}`);
    };

    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">
            {/* Main title for the matches screen */}
            <Text className="text-2xl font-bold mb-6">Active Matches</Text>

            {/* List of all available matches */}
            <FlatList
                data={matches}                           // Array of match objects from context
                keyExtractor={(item) => item.id}        // Use match ID as unique key
                renderItem={({ item }) => {
                    // Check if match is full (reached max players)
                    const isFull = item.players.length >= item.maxPlayers;

                    return (
                        <View className="mb-3">
                            <HostButton
                                // Display match info: name, difficulty, privacy, player count
                                label={`${item.name} (${item.difficulty}) - ${item.privacy} | Players: ${item.players.length}/${item.maxPlayers}`}
                                selected={false}
                                onPress={() => handleConfirm(item.id)}
                                // Show eye icon for full matches (spectate only)
                                icon={
                                    isFull ? (
                                        <MaterialCommunityIcons
                                            name="eye-outline"
                                            size={20}
                                            color="white"
                                        />
                                    ) : undefined
                                }
                                // Color coding: red for full matches, green for joinable
                                extraClass={isFull ? "bg-red-500" : "bg-green-500"}
                            />
                        </View>
                    );
                }}
                // Show message when no matches are available
                ListEmptyComponent={
                    <Text className="text-center text-gray-500 mt-4">
                        No matches yet. Host one!
                    </Text>
                }
            />

            {/* Host new match button at bottom */}
            <View className="mt-6">
                <HostButton
                    label="Host a Match"
                    selected                                    // Makes button appear selected/highlighted
                    onPress={() => router.push("/matches-screen/host")}
                />
            </View>
        </SafeAreaView>
    );
}
