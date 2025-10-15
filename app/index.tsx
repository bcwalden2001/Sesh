import { Text, View, Button, SafeAreaView } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {
    const router = useRouter();

    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">
            <View className="flex-1 justify-center items-center">
                <Text className="text-3xl">Welcome to the app Kendama!</Text>

                <View className="mt-6 w-40">
                    <Button
                        title="Go to Leaderboard"
                        color="blue"
                        onPress={() => router.push("/leaderboard screen/leaderboard")}
                    />
                </View>

                <View className="mt-6 w-40">
                    <Button
                        title="Go to Matches"
                        color="blue"
                        onPress={() => router.push("/matches-screen")}
                    />
                </View>
            </View>
        </SafeAreaView>
    );
}