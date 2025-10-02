// matches-screen/join/[id].tsx
import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import Button from "../../../components/Button";
import { useMatches } from "../context/MatchesContext";

export default function JoinMatchScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { matches } = useMatches();
    const match = matches.find((m) => m.id === id);
    const router = useRouter();
    const [password, setPassword] = useState("");

    if (!match) {
        return (
            <SafeAreaView className="flex-1 items-center justify-center bg-gray-100">
                <Text className="text-xl">Match not found</Text>
            </SafeAreaView>
        );
    }

    const isSpectating = match.players.length >= match.maxPlayers;

    const handleJoin = () => {
        if (!isSpectating) {
            // Player join
            if (match.privacy === "Private" && match.password !== password) {
                alert("Incorrect password!");
                return;
            }
            alert(`Joined ${match.name} as a player!`);
        } else {
            // Spectator join
            alert(`Joined ${match.name} as a spectator!`);
        }
        // @ts-ignore
        router.push("/matches-screen");
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl font-bold mb-6">
                {isSpectating ? "Spectating" : "Join"} {match.name}
            </Text>
            <Text className="text-lg mb-2">Difficulty: {match.difficulty}</Text>
            <Text className="text-lg mb-4">
                Players: {match.players.join(", ")} ({match.players.length}/{match.maxPlayers})
            </Text>
            <Text className="text-lg mb-4">Privacy: {match.privacy}</Text>

            {/* Only show password input if private and joining as player */}
            {!isSpectating && match.privacy === "Private" && (
                <>
                    <Text className="text-lg mb-2">Enter Password</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Password"
                        secureTextEntry
                        className="border border-gray-300 rounded-lg p-3 bg-white mb-4"
                    />
                </>
            )}

            <Button
                label={isSpectating ? "Spectate Match" : "Join Match"}
                color={isSpectating ? "gray" : "green"}
                onPress={handleJoin}
            />
            <View className="mt-4">
                <Button label="Cancel" color="red" onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
