import { createContext, useEffect, useState } from "react";
import  axios  from 'axios'





    export let UserContext = createContext()

    export function UserContextProvider (props) {

    let [user, setUser] = useState(null)
    async function getUserData(){

        try{
            let {data} = await axios.get(`https://linked-posts.routemisr.com/users/profile-data`,{
                headers:{
                    token: localStorage.getItem("token")
                }
            })
        
            if(data.message == "success"){
                setUser(data.user)
            }

        } catch (error){
            console.error(error.message);
            
        }
        
        
        


    }

    useEffect(()=>{
        if(localStorage.getItem("token")) {
            getUserData()
        }
    },[])

    return <UserContext.Provider value={{getUserData , user , setUser}}>
        {props.children}

    </UserContext.Provider>


    
}