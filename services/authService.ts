import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from "firebase/auth" // firebase SDK
import { auth, db } from "./firebase"
import { doc, setDoc } from "firebase/firestore" // file store wala data save karanawa
import AsyncStorage from "@react-native-async-storage/async-storage"

export const login = async (email:string , password:string) => {
    return await signInWithEmailAndPassword(auth, email, password)
}

export const registerUser = async (
    name:string , 
    email:string , 
    password:string
) => {
    const userCredentials = await createUserWithEmailAndPassword(auth , email , password)
    await updateProfile(userCredentials.user , { // save in authenticated
        displayName: name,
        photoURL: ""
    })

    // role
    // firestore(db)
    setDoc(doc(db, "users", userCredentials.user.uid), {
        name, // name:name -> name kiyala denna puluwan
        role: "",
        email,
        createdAt: new Date()
    })
    // database instance, collection, document id, document
    return userCredentials.user 
}

export const logout = async() => {
    await signOut(auth) // auth -> kawada kohenda signout karanna oni kiyala danagannawa
    AsyncStorage.clear()
    // AsyncStorage.setItem("key", {})
    // AsyncStorage.setItem("key")
    return
}