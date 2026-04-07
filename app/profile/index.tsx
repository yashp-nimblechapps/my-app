import { Pressable, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function ProfileScreen() {
    const router = useRouter();
  return (
    <View className='flex-1 justify-center items-center bg-white'>
      <Text className='text-3xl text-pink-500'>My Profile</Text>

      <Pressable 
        onPress={() => router.push('/profile/settings')}
        className="bg-pink-600 p-4 rounded-md mt-4" >
            <Text className="text-white text-center">Go to Settings Screen</Text>
      </Pressable>
    </View>
  )
}
