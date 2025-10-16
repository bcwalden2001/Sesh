import { Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Button from "@/components/Button";

export default function HomeScreen() {
    const router = useRouter();

    // @ts-ignore
   
    return (
        <SafeAreaView className="flex-1 p-4 bg-gray-100">

                <View className="mt-6 w-40">
                    <Button
                        label="Go to Leaderboard"

                        onPress={() => router.push("./leaderboard")}
                    />
                </View>

                <View className="mt-6 w-40">
                    <Button
                        label="Go to Matches"

                        onPress={() => router.push("/matches-screen")}
                    />
                </View>

            <View className="mt-6 w-40">
                <Button
                    label="Go to Sign In"

                    onPress={() => router.push("/(auth)/SignIn")}
                />
            </View>
            
        </SafeAreaView>
    );
}