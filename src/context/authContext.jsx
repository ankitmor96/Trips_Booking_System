import { children, useEffect, useState } from "react";
import { createContext } from "react";
import {firebaseAuth} from "../config/firebase"
import { onAuthStateChanged } from "firebase/auth";




export const authContext = createContext({
    user: null,
    loading: true,
});

const AuthContextProvider = ({ children }) => {
    const [user,setUser] = useState(null);

    const [loading,setLoading] = useState(true);


    useEffect (()=>{
        const unSubscribe = onAuthStateChanged(firebaseAuth, (currentUser)=> {
            setUser(currentUser);
            setLoading(false);
        });

        return ()=> unSubscribe();
    },[]);

    const value = {user,loading};



    return (
        <authContext.Provider value={value}>{children}</authContext.Provider>
    );
};


export default AuthContextProvider;