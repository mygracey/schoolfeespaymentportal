
import Logout from "./Components/LogoutPage/LogoutPage"
import Navbar from "./Components/Navbar/Navbar"
import PaymentGateway from "./Components/PaymentGateway/PaymentGateway"
import Home from "./Components/Home/Home"
import Register from "./Components/Register/Register"
import Login from "./Components/Login/Login"
import About from "./Components/About/About"
import FAQ from "./Components/FAQ/FAQ"
import Contact from "./Components/Contact/Contact"
import Dashboard from "./Components/Dashboard/Dashboard"
import Error from "./Components/Error/Error"
import Footer from "./Components/Footer/Footer"

import {BrowserRouter as Router,Routes,Route} from "react-router-dom"

function App(){
  return(
    <>
    <Router>
          {/* <Navbar/> */}
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/register" element={<Register/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/about" element={<About/>}/>
            <Route path="/faq" element={<FAQ/>}/>
            <Route path="/contact" element={<Contact/>}/>
            <Route path="/paymentgateway" element={<PaymentGateway/>} />
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/logout" element={<Logout/>}/>
            <Route path="*" element={<Error/>}/>

        </Routes>
          <Footer />
    </Router>
    
    </>
  )
}

export default App