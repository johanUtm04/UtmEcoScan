import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
//Importamos Molde de la grafica  
import type { GraficaSensorProps } from "../ui";

//Declaramos el componente, recibe como argumento datos, con cierta estructura
function GraficaSensor({datos}:GraficaSensorProps){
  //Transformamos los datos recibidos para que la grafica pueda leerlos
  const datosFormateados = datos.map(d => ({
    fecha: d.timestamp.toLocaleTimeString(),  //Fecha en formato legible HH:MM:SS
    valor: d.valor  //Valor numerico del sensor 
  }));
  //Comienza dibujado
  return (
    <div style={{ width: "100%", height: 300, borderRadius: "5px"}}>
      <ResponsiveContainer>
        {/* Datos a mostrar con un puntito */}
        <LineChart data={datosFormateados}> 
          {/* Cuadricula de lineas puntadas */}
          <CartesianGrid strokeDasharray="9 9" />
          {/* Eje x: se basa en el campo fecha del arreglo de datos */}
          <XAxis dataKey="fecha" />
          {/* Eje y: se genera Automaticamente segun los valores */}
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="valor" stroke="#1de4f7" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default GraficaSensor;
