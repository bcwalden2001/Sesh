// matches-screen/host.tsx
import React, { useState } from "react";
import { View, Text, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import HostButton from "./components/HostButton";
import { useMatches } from "./context/MatchesContext";

export default function HostMatchScreen() {
    const [matchName, setMatchName] = useState("");
    const [difficulty, setDifficulty] = useState("Casual");
    const [isPrivate, setIsPrivate] = useState(false);
    const [password, setPassword] = useState("");
    const { addMatch } = useMatches();
    const router = useRouter();

    const handleHost = () => {
        if (!matchName.trim()) {
            alert("Please enter a match name");
            return;
        }
        if (isPrivate && !password.trim()) {
            alert("Please enter a password for a private match");
            return;
        }

        addMatch({
            id: Date.now().toString(),
            name: matchName,
            difficulty,
            privacy: isPrivate ? "Private" : "Public",
            password: isPrivate ? password : null,
            players: [],
            maxPlayers: 2,
        });

        // @ts-ignore
        router.push("/matches-screen");
    };

    return (
        <SafeAreaView className="flex-1 bg-gray-100 p-4">
            <Text className="text-2xl font-bold mb-6 text-black">Host Match</Text>

            {/* Match Name */}
            <Text className="text-lg mb-2 text-black">Match Name</Text>
            <TextInput
                value={matchName}
                onChangeText={setMatchName}
                placeholder="Enter match name"
                maxLength={30} // Limit to 30 characters
                className="border border-gray-300 rounded-lg p-3 mb-1 bg-white text-black"
            />
            <Text className="text-gray-500 text-sm mb-4">
                {matchName.length} / 30 characters
            </Text>

            {/* Difficulty Buttons */}
            <Text className="text-lg mb-2 text-black">Difficulty</Text>
            <View className="flex-col space-y-2 mb-4">
                {["Casual", "Intermediate", "Competitive"].map((level) => (
                    <HostButton
                        key={level}
                        label={level}
                        selected={difficulty === level}
                        onPress={() => setDifficulty(level)}
                    />
                ))}
            </View>

            {/* Private Toggle */}
            <View className="flex-row items-center justify-between mb-4">
                <Text className="text-lg text-black">Private Match</Text>
                <HostButton
                    label={isPrivate ? "ON" : "OFF"}
                    selected={isPrivate}
                    onPress={() => setIsPrivate(!isPrivate)}
                />
            </View>

            {/* Password Input */}
            {isPrivate && (
                <>
                    <Text className="text-lg mb-2 text-black">Password</Text>
                    <TextInput
                        value={password}
                        onChangeText={setPassword}
                        placeholder="Enter password"
                        secureTextEntry
                        className="border border-gray-300 rounded-lg p-3 mb-4 bg-white text-black"
                    />
                </>
            )}

            {/* Action Buttons */}
            <HostButton label="Create Match" selected onPress={handleHost} />
            <View className="mt-6">
                <HostButton label="Cancel" selected={false} onPress={() => router.back()} />
            </View>
        </SafeAreaView>
    );
}
