import { Routes,Route,Outlet } from "react-router-dom"
import Home from "./pages/Home"
import NavBar from "./components/NavBar"
import ProductDetails from "./components/ProductDetails"
import SignUp from "./components/SignUp"
import LogIn from "./components/LogIn"
import Cart from "./pages/Cart"
import CheckOut from "./pages/CheckOut"
import Orders from "./pages/Orders.jsx"
import Admin from "./pages/Admin.jsx"
import AdminRoute from "./components/AdminRoute.jsx"

const MainLayOut = ()=>{
  return(
    <>
      <NavBar/>
      <main className="pt-17">
        <Outlet/>
      </main>
    </>
  )
}




function App() {


  return (
  
  
   
      <Routes>

        <Route element={<MainLayOut/>}>
        <Route path="/" element={<Home/>}/>
        <Route path="/product/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={<Cart/>}/>
        <Route path="/checkout" element={<CheckOut/>}/>
        <Route path="/orders" element={<Orders/>}/>
        <Route path="/admin" element={<AdminRoute><Admin/></AdminRoute>}/>
        </Route>


        <Route path="/signup" element={<SignUp/>}/>
        <Route path="/login" element={<LogIn/>}/>
      </Routes>
 
  )
}

export default App
