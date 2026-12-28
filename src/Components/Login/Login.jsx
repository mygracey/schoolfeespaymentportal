import {useState,useEffect} from "react"
import {FaEye,FaEyeSlash,FaBars,FaTimes} from "react-icons/fa"
import loginimage from "../../assets/student1.jpg"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {Link,useNavigate} from "react-router-dom"
import {signInWithEmailAndPassword,onAuthStateChanged} from "firebase/auth"
import {auth} from "../FirebaseConfig.jsx"

import "./Login.css"

function Login(){

const navigate=useNavigate()
const[showPassword,setShowPassword] = useState(false)
const[user,setUser] = useState(null)
const[email,setEmail] = useState("")
const[password,setPassword] = useState("")
const[message,setMessage] = useState("")


function hideshow(){
    setShowPassword(!showPassword)
}

useEffect(()=>{
    const unsubscribed = onAuthStateChanged(auth,(currentUser)=>{
        setUser(currentUser)
    })
    return ()=>unsubscribed()    

},[])


async function handleLogin(e){
e.preventDefault()

if(email == "" || password == ""){
 setMessage("Your email and password are required!")
}
else{
   const loggedinUser = await signInWithEmailAndPassword(auth,email,password)

   const user = loggedinUser.user 

   if(user){
    setMessage("Login successful...redirecting you to payment portal")
    setTimeout(()=>{
        navigate("/paymentgateway")
    },3000)
   }
   else{
    setMessage("Unkown user.")
   }
   
}

}



function handleOpenMenu(){

    const loginMenu = document.querySelector('.login-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    loginMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"

}


function handleCloseMenu(){

    const loginMenu = document.querySelector('.login-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    loginMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"
}



    return(
        <section className="login">
             <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

                <ul className="login-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Home</Link>
                    <Link to="/register" className="btn-register-link">Create Account</Link>
                </ul>

                    <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                    <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>

            </nav>
            <div className="login-wrapper container">
                <div className="card-left">
                    <img src={loginimage}/>
                </div>
                <div className="card-right">
                    {user ? <h3>Welcome {user.displayName}!</h3>:""}
                    <h2>Sign in to access payment portal</h2>
                    <form>
                        <h3 className="message">{message}</h3>
                        <input type="text" placeholder="Enter email" autoComplete="off" onChange={(e)=>{setEmail(e.target.value)}}/><br />
                        
                        <div className="form-input">
                           <input type={showPassword ? "text" : "password"} placeholder="Enter password" onChange={(e)=>{setPassword(e.target.value)}}/> <span onClick={hideshow}>{showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/>} </span>
                        </div>

                                              
                        <button onClick={handleLogin}>Login</button>
                        <div className="account-info">
                            <p>New to the payment portal?</p>
                            <Link to="/register" className="register-link">Create Account</Link>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Login