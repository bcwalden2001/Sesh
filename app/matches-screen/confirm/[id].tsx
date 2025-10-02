// matches-screen/confirm/[id].tsx
import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter, useLocalSearchParams } from "expo-router";
import HostButton from "../components/HostButton";
import { useMatches } from "../context/MatchesContext";

export default function ConfirmJoinScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const { matches, joinPlayer, joinSpectator } = useMatches();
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

    const isFull = match.players.length >= match.maxPlayers;
    const canJoinPlayer = !isFull;

    const handleJoin = () => {
        if (canJoinPlayer) {
            // joining as player
            if (match.privacy === "Private" && match.password !== password) {
                alert("Incorrect password!");
                return;
            }
            joinPlayer(match.id, "Player"); // replace with actual player ID
            alert(`Joined ${match.name} as a player!`);
        } else {
            // joining as spectator
            joinSpectator(match.id, "Player"); // replace with actual spectator ID
            alert(`Joined ${match.name} as a spectator!`);
        }
        // @ts-ignore
        router.push("/matches-screen");
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl font-bold mb-6">Confirm Join</Text>
            <Text className="text-lg mb-2">Match: {match.name}</Text>
            <Text className="text-lg mb-2">Difficulty: {match.difficulty}</Text>
            <Text className="text-lg mb-4">
                Players: {match.players.join(", ")} ({match.players.length}/{match.maxPlayers})
            </Text>
            <Text className="text-lg mb-4">Privacy: {match.privacy}</Text>

            {/* Password input only if private & can join as player */}
            {canJoinPlayer && match.privacy === "Private" && (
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

            <HostButton
                label={canJoinPlayer ? "Join as Player" : "Join as Spectator"}
                selected
                onPress={handleJoin}
            />

            <View className="mt-4">
                <HostButton label="Cancel" selected={false} onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
