import { useState, useEffect } from "react";
import { guardarLectura } from "../hooks/useGuardarLectura";
import { SENSORES } from "../constantes";

//INICIA LA FUNCION
export const useConexionPlaca = (url: string, sensores: string[], intervaloMs: number = 5000) => {  //, le pasamos el url, la lista de sensores y un intervalo

    //Constante encargada de Verificar si hay Sensores conectados
    const [conectados, setConectados] = useState<Record<string, boolean>>(
        sensores.reduce((acc,s) => ({...acc, [s]: false}),{})   
    );

    //Funcuion para verificar conexion con la placa cada 5 segundos
    const verificarConexion = async() =>{
        if (!url || url.trim() === "") {
            //Si la url esta vacia, coloca todos en vacio dentro de sensores
            setConectados(sensores.reduce((acc, s)=>({...acc, [s]: false}),{}));
            return;
        }

        try {
            //Lectura simulada, borrar--
/*             const sensores = [SENSORES.CO2, SENSORES.TEMPERATURA, SENSORES.PM25];
            const dataSimulada = {
                sensor: sensores[Math.floor(Math.random() * sensores.length)],
                valor: Math.floor(Math.random() * 10000),
            }; */
            const respuesta = await fetch (url, {method: "GET"});
            //Si se toma algo del fetch, lo mostramos en consola
            if (respuesta) {console.log("estamos ok")}

            const data = await respuesta.json(); //Los formamos en un objeto json
            //Aqui creamos una variable con arreglos y seran booleanos
            console.log("Esta mal, no tenemos conexion con la placa", data)
/*             if (dataSimulada.sensor === SENSORES.PM25) guardarLectura("PM2.5", data.pm25);
            if (dataSimulada.sensor === SENSORES.TEMPERATURA) guardarLectura("Temperatura", data.temp);
            if (dataSimulada.sensor === SENSORES.CO2) guardarLectura("CO2", data.co2); */
            const nuevoEstado: Record<string, boolean> = {};
            //Lo recorremos cada uno de estos
            sensores.forEach ((s) =>{
            nuevoEstado[s] = data[s] !== true  //Si hay un valor, encendido
            });
            setConectados(nuevoEstado);
            console.log("W2M: ", nuevoEstado)
            console.log("Prueba de Temperatura", data.pm25)
        } catch (error) { //Si ocurre un error, lo muestra como desconcetado
        const sensores = [SENSORES.CO2, SENSORES.TEMPERATURA, SENSORES.PM25];
        const dataSimulada = {
        sensor: sensores[Math.floor(Math.random() * sensores.length)],
        valor: Math.floor(Math.random() * 10000),
        };

        console.log("Ejemplo de data:", dataSimulada);
        }
    };

    useEffect(()=>{
        verificarConexion();  
        const intervalo = setInterval(verificarConexion, intervaloMs) //Funcion incorporada(B-I)
        return () => clearInterval(intervalo);
    }, [url, intervaloMs]) 

    console.log("lol: ", conectados )
    return conectados;
}