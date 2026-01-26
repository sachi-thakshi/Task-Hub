// hama ekakatama apply wena layout eka
import { AuthProvider } from '@/context/AuthContext'
import { LoaderProvider } from '@/context/LoaderContext'
import { Slot } from 'expo-router'
import React from 'react'
import { View } from 'react-native'
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context'

// App.tsx eka wage react wala - app ekema podu dewal meke thiyenne
const RootLayout = () => {
  const insets = useSafeAreaInsets()  
  // insets - device safe area values (top, bottom right, left sizes status bar height)
  console.log(insets)

  return (
    <LoaderProvider>
      <AuthProvider>
          {/* onima thanaka idan dan Loader eka access karanna puluwan */}
          <View className="flex-1" style={{ marginTop: insets.top}}>
            <Slot/> 
          {/* hamadeema penne me slot eka nisa  */}
      </View>
      </AuthProvider>
      
    </LoaderProvider>


    // SafeAreaView - react native eken deprecate karala thiynne . status bar eka magaharala content eka load wenawa meken.
    // <SafeAreaView className='flex-1'> 
      // <Slot/>
    // </SafeAreaView>  
  )
}

export default RootLayout
