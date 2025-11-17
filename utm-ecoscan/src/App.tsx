//🟢Importaciones 
import { logout, LoadingBar, LoginPage, DashboardPage } from "./ui";
import { logo, logoTics, fondoTablero, sensorTemperatura, co2, particulas, utmLogo25, logoUniversidad } from "./assets";
import { usePreloadImages } from "./hooks/usePreloadImages";
import { useAuthListener } from "./hooks/useUnsubscribe";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
function App() {
  //🟢Hooks/Constantes
  usePreloadImages([logo, logoTics, fondoTablero, sensorTemperatura, co2, particulas, utmLogo25, logoUniversidad]);
  const { usuario, loading } = useAuthListener();

  if (loading) return <LoadingBar />;
  const handleLogout = () => logout();
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            //🟢Si el usuarios es positivo, mostramos la página principal de la aplicaion 'DashboardPage', si no, vamos al logeo
            usuario ? (                     //🟢handleLogout es una funcion para cerrar sesion
              <DashboardPage user={usuario} onLogout={handleLogout} />
            ) : (
              <LoginPage />  
            )
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
