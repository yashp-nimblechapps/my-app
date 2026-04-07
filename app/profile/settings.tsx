import { Pressable, Text, View } from 'react-native'
import React from 'react'
import { useRouter } from 'expo-router'

export default function SettingsScreen() {
    const router = useRouter();
  return (
    <View className='flex-1 justify-center items-center bg-white'>
      <Text className='text-3xl text-purple-800'>Settings</Text>

      <Pressable 
        onPress={() => router.push('/profile/')}
        className="bg-pink-600 p-4 rounded-md mt-4" >
            <Text className="text-white text-center">Go to Profile Screen</Text>
      </Pressable>
    </View>
  )
}