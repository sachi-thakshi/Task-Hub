import { addDoc, collection, getDocs, orderBy, query, where } from "firebase/firestore"
import { db } from "./firebase"
import { getAuth } from "firebase/auth"

const auth = getAuth() // service ekedi meka use karanna 

const tasksCollection = collection(db, "tasks")

export const addTask = async (
    title:string , 
    description:string , 
    isComplete:boolean = false
) => {
    const user = auth.currentUser
    if (!user) {
        return
    }
    // if (!user) return

    // addDoc - data save karanna puluwan- firebase wala meka use karanne
    await addDoc(tasksCollection, {
        title,
        description,
        isComplete,
        userId: user.uid,
        createdAt: new Date().toISOString()
    }) 
} 

export const getAllTasks = async() => {
    const user = auth.currentUser
    if(!user) return

    const q = query(
        tasksCollection, 
        where("userId", "==", user.uid), 
        orderBy("createdAt", "desc")
    ) // collection eka denawa . 
    // graphQL wada karnneth mema

    const snapshot = await getDocs(q)
    return snapshot.docs.map(document => {
        const data = document.data()
        return {
            id:document.id,
            title:data.title as string,
            description: data.description as string,
            isComplete: (data.isComplete as boolean) || false,
            createdAt: data.createdAt as string
        }
    })

}