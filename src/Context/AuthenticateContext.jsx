import { createContext, useState } from "react";


export const AuthContext = createContext(null);


function AuthenticateContext ({children}) {
    const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("currentUser")));
    const [username , setUsername] = useState("");
    const [password , setPassword] = useState("");
    const [fullname , setFullname] = useState("");
    const [confirmpass , setConfirmpass] = useState("");

    const [favorites , setFavorites] = useState(() =>{
        const saved = JSON.parse(localStorage.getItem("favorites"));
        if (saved) {
            return saved;
        
        } else {
            return [];
        }
    });




    return(
        <AuthContext.Provider value ={{confirmpass , setConfirmpass, username , setUsername , password , setPassword , user , setUser , fullname , setFullname , favorites , setFavorites }} >
        
        {children}

        </AuthContext.Provider>


    )
}
export default AuthenticateContext;