import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google';
import ContextShare from './context/ContextShare.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <BrowserRouter>
   <GoogleOAuthProvider clientId="38005168111-uatv5nn5usjt99a4rvloj4fp94jl5lal.apps.googleusercontent.com">
        <ContextShare>
           <App />
        </ContextShare>
    
    </GoogleOAuthProvider>;
       
   </BrowserRouter>
  </StrictMode>,
)
