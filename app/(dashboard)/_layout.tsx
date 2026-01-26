// Dashboard eke layout ekata witharai
import React from 'react'
import { Tabs } from 'expo-router'
import MaterialIcons from '@expo/vector-icons/MaterialIcons'

const tabs = [
    {name:"home", title:"Home", icon:"home"},
    {name:"tasks", title:"Tabs", icon:"list"},
    {name:"news", title:"News", icon:"article"},
    {name:"profile", title:"Profile", icon:"person"}
] as const
const DashBoardLayout = () => {
    return (
        <Tabs 
            screenOptions={{
                headerShown:false
            }}
            // tabBar={(prop) =><></>} 
            // tab bar eka customize karanna puluwan
        >
            {
                tabs.map(({ name, title, icon}: any) =>(
                    <Tabs.Screen
                        name={name}
                        options={{
                            title:title,
                            tabBarIcon: ({color , size}) => (
                                <MaterialIcons 
                                        name={icon}
                                        color={color}
                                        size={size}
                                />
                            )
                        }}
                    />
                ))
            }
        </Tabs>
    )
        
}

export default DashBoardLayout

// mada thiyena content eka witharai wenas karannne
// <Tabs.Screen
//                 name="home"
//                 options={{
//                     title:"Home",
//                     // const color = data.color
//                     // const {color} = data
//                     tabBarIcon:({color, size}) =>{
//                          <MaterialIcons
//                             name='home-filled'
//                             color={color}
//                             size={size} />
//                     }
//                 }}
// />
// <Tabs.Screen 
//                 name="tasks"
//                 options={{title:"Tasks"}}
// />
//             <Tabs.Screen 
//                 name="news"
//                 options={{title:"News"}}
//             />
//             <Tabs.Screen 
//                 name="profile"
//                 options={{title:"Profile"}}
//                 />