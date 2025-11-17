import { StrictMode } from 'react'  
import { createRoot } from 'react-dom/client' 
import '../src/css/app.css'
import '../src/css/loginRegister.css'
import '../src/css/tablero.css'
import '../src/css/footer.css'
import '../src/css/notifications.css'
import '../src/css/responsividad.css'

import App from './App.tsx' 

import 'bootstrap/dist/css/bootstrap.min.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)
