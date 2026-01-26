import React from "react"
import { Stack  } from "expo-router"

const AuthLayout = () => {
    return(
        <Stack
            screenOptions={{
                headerShown: false, // back button eka penne na
                animation: "slide_from_right"  // pages change karanakota wena animation eka
            }}
        >
            <Stack.Screen 
                name="login" 
                options={{
                    title:"Login"
                }}
            />
            <Stack.Screen 
                name="register" 
                options={{
                    title:"Register"
                }}
            />
        </Stack>
    )
}

export default AuthLayout