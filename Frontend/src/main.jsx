import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from "react-toastify";
import { UserProvider } from './UserContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <UserProvider>
      <ToastContainer 
        position="bottom-right"
        autoClose={1500}
        pauseOnFocusLoss={false}
        pauseOnHover={false}
      />
     <App />
      </UserProvider>
    </BrowserRouter>
  </StrictMode>,
)
