<<<<<<< HEAD
import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Button from "../components/Button";
=======
import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Button from "@/components/Button";
>>>>>>> f14185dc (Started on the live match screen)

export default function HomeScreen() {
    const router = useRouter();

    // @ts-ignore
    // @ts-ignore
    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">

<<<<<<< HEAD
            <View className="mt-6">
                <Button
                    label="Go to Matches"
                    color="blue"
                    onPress={() => router.push("/matches-screen")}
                />
=======
                <View className="mt-6 w-40">
                    <Button
                        label="Go to Leaderboard"

                        onPress={() => router.push("/leaderboard")}
                    />
                </View>

                <View className="mt-6 w-40">
                    <Button
                        label="Go to Matches"

                        onPress={() => router.push("/matches-screen")}
                    />
                </View>
>>>>>>> f14185dc (Started on the live match screen)
            </View>
        </SafeAreaView>
    );
}
