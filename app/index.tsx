import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Button from "../components/Button";

export default function HomeScreen() {
    const router = useRouter();

    // @ts-ignore
    // @ts-ignore
    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">

            <View className="mt-6">
                <Button
                    label="Go to Matches"
                    color="blue"
                    onPress={() => router.push("/matches-screen")}
                />
            </View>
        </SafeAreaView>
    );
}
