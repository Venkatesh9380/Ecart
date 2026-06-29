import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import './index.css'
//import App from './App.jsx'
import { Mymap } from './Map/Map.jsx'
// import { Authcontext } from './contextapi/Contextapi.jsx'
import Contextapi from './contextapi/Contextapi.jsx'
import CartProvider from './components/Homecomp/CartContext.jsx'



createRoot(document.getElementById('root')).render(

   <Contextapi>
       <CartProvider>
       
         <RouterProvider router={Mymap} />
         </CartProvider>
      
   </Contextapi>
)
