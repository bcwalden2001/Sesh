
import { Text, View, Button } from "react-native";
import { useRouter } from "expo-router";

export default function Index() {

    const router = useRouter();

    return (
        <View className="flex-1 justify-center items-center">
            <Text className="text-3xl">Welcome to the app Kendama!</Text>

            <View className="mt-6 w-40">
                <Button
                    title="Go to Leaderboard"
                    color="blue"
                    // @ts-ignore
                    onPress={() => router.push("/leaderboard")}
                />
            </View>
        </View>
    );
}
