
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import TestComponetes from './TestComponetes.jsx'
import { ContextProvider } from './componets/context/MyContext.jsx'

createRoot(document.getElementById('root')).render(
    //  <App/>
    <ContextProvider>
    <TestComponetes/>
     </ContextProvider>
)
