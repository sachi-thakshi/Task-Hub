import { View, Text, TouchableOpacity } from 'react-native'
import React from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'
import { useRouter } from 'expo-router'

const Tasks = () => {
  const router = useRouter()

  return (
    <View className='flex-1 bg-blue-900 justify-center items-center px-6'>
      <TouchableOpacity
          className='bg-green-400 rounded-full shadow-lg p-2 m-6 absolute bottom-0 right-0'
          onPress={() =>{
            router.push("/tasks/form")
          }}
      >
          <MaterialIcons
              name="add"
              size={40}
              color="#fff"
          />
      </TouchableOpacity>
      <Text className = "text-white text-4xl font-bold mb-2">Tasks</Text>
    </View>
  )
}

export default Tasks