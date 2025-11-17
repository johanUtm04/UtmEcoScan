import { addDoc, getFirestore, Timestamp, collection } from "firebase/firestore"
import {app} from "../firebase"

const db = getFirestore(app);

export const guardarLectura = async (sensor: string, valor: number) => {
    try {
        await addDoc (collection(db, "lecturas"),{
            sensor, 
            valor, 
            Timestamp: Timestamp.now()
        });
        console.log("Lectura guardada en Firestore: ", sensor, valor);
    } catch (error) {
        console.log("Error al guardar la lectura: ", error)
    }
};

export default guardarLectura;
