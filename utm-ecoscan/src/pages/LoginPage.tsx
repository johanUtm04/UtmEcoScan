//🟢Importaciones
import { useState } from "react";  
import { Button } from "../ui";       
import { RegisterForm, LoginForm } from "../ui"; 
import Footer from "../components/Footer";  

function LoginPage (){
  //🟢hooks/contantes
  const [showRegister, setShowRegister] = useState(false);
  return (
    <div className="main-container-app">
      {/*🟢Si es postivo(A primera intancia no lo es) asi que nos vamos por la 2da opcion 'LoginForm'*/}
      {showRegister ? <RegisterForm /> : <LoginForm />} 
      <Button
        className="button-alternar-login-register"
        onClick={() => setShowRegister(!showRegister)}
      >
        {/* 🟢Cambiar el texto del boton entre una y otra */}
        {showRegister
          ? "¿Ya tienes cuenta? Iniciar sesión"
          : "¿No tienes cuenta? Registrarte GRATIS"}
      </Button>
      <Footer />
    </div>
  );
};

export default LoginPage;
