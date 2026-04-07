import { Text, View } from 'react-native'
import React from 'react'
import { Stack, useLocalSearchParams } from 'expo-router'

export default function DynamicScreen() {
    const { name } = useLocalSearchParams();
  return (
    <>
        <Stack.Screen 
            options={{
                title: name ? String(name) : 'User',
            }}
        />
        <View className='flex-1 justify-center items-center bg-white px-4'>
        <Text className='text-3xl text-green-600'>Hello, {name}</Text>
        <Text className='text-xl mt-4'>This is your personalized screen</Text>
        </View>
    </>
  )
}