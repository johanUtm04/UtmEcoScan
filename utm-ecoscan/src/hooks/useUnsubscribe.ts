import { useEffect, useState } from "react";   
import { onUserStateChanged } from "../ui";    

export function useAuthListener (){
    const [usuario, setUsuario] = useState<any>(null);
    const [loading, setLoading] = useState (true);

    useEffect (() => {
        //🟢Funcion para tomar el nombre del usuario actual, y activar barra de carga
        const unsubscribe = onUserStateChanged((currentUser) =>{
            setUsuario(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    },[]);
    //🟢Si o si se devuelven estas variables cada que se llama useAuthListener
    return {usuario, loading};
}