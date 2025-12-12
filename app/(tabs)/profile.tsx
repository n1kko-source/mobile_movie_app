import React from "react";
import { View, Text, Image, TouchableOpacity, ScrollView, FlatList } from "react-native";
import { useRouter } from "expo-router";
import {images} from "@/constants/images";
import TrendingCard from "@/components/TrendingCard";
import useFetch from "@/services/useFetch";
import {getTrendingMovies} from "@/services/appwrite";

export default function Profile() {
    const router = useRouter();

    // Simular datos del usuario
    const user = {
        name: "John Doe",
        email: "johndoe@example.com",
    };

    const {
        data: trendingMovies,
        loading: trendingLoading,
        error: trendingError,
    } = useFetch(getTrendingMovies);

    return (
        <View className="flex-1 bg-primary">
            <ScrollView className="flex-1 px-5">
                <View className="flex items-center mt-10 mb-5">
                    <Image
                        source={images.userProfile}
                        className="w-24 h-24 rounded-full"
                    />
                    <Text className="text-white text-2xl font-bold mt-3">{user.name}</Text>
                    <Text className="text-white text-lg">{user.email}</Text>
                </View>

                <View className="mt-10">
                    <Text className="text-lg text-white font-bold mb-3">Settings</Text>
                    <TouchableOpacity
                        className="bg-gray-800 p-3 rounded mb-2"

                    >
                        <Text className="text-white">Edit Profile</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="bg-gray-800 p-3 rounded mb-2"

                    >
                        <Text className="text-white">Change Password</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="bg-gray-800 p-3 rounded mb-2"

                    >
                        <Text className="text-white">Notification Settings</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        className="bg-gray-800 p-3 rounded mb-2"
                        onPress={() => console.log("Logout")}
                    >
                        <Text className="text-white">Logout</Text>
                    </TouchableOpacity>
                </View>

                <View className="mt-10">
                    <Text className="text-lg text-white font-bold mb-3">Watched Movies</Text>
                    <FlatList
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        ItemSeparatorComponent={() =>
                            <View className="w-4"/>}
                        className="mb-4 mt-3"
                        data={trendingMovies}
                        renderItem={({
                                         item, index
                                     }) => (
                            <TrendingCard movie={item} index={index}/>
                        )}
                        keyExtractor={(item) => item.movie_id.toString()}
                    />
                </View>
            </ScrollView>
        </View>
    );
}