import {useState} from "react"
import {FaEye,FaEyeSlash,FaBars,FaTimes} from "react-icons/fa"
import registerimage from "../../assets/student2.jpg"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {Link,useNavigate} from "react-router-dom"

import {createUserWithEmailAndPassword,updateProfile} from "firebase/auth"
import {auth} from "../FirebaseConfig.jsx"




import "./Register.css"

function Register(){
    const navigate = useNavigate()
    const [showPassword,setShowPassword] = useState(false)
    const[username,setUsername] = useState("")
    const[email,setEmail] = useState("")
    const[password,setPasswrd] = useState("")
    const[cpassword,setConfirmPassword] = useState("")
    const[message,setMessage] = useState("")
 

    function hideshow(){
        setShowPassword(!showPassword)
    }
   
    const emailRegex = /[a-zA-Z0-9]+@[a-z]+\.[a-z]+/

    async function handleRegister(e){
        e.preventDefault()
         

        if(username == "" || email == "" || password == "" || cpassword == ""){
            setMessage("Please fill in all fields!")
            setTimeout(() => {
                window.location.reload()
            },2000);
        }
        else if(password.length < 6){
            setMessage("Your password is too short")
        }
        else if(password.length > 12){
            setMessage("Your password is too long")
        }
        else if(emailRegex.test(email) && password.length == cpassword.length){
            const currentUser =await createUserWithEmailAndPassword(auth,email,password)
            const user = currentUser.user 
            console.log(user)
            await updateProfile(user,{
                displayName:username
            })

            
            setTimeout(() => {
                navigate("/login")
            }, 4000);
        }
        else{
            setMessage("Sorry, account creation failed. Try again")
        }
 
        

    }

    function handleOpenMenu(){

        const registerMenu = document.querySelector('.register-menu')
        const openMenu = document.querySelector('.open-menu-icon')
        const closeMenu = document.querySelector('.close-menu-icon')

        registerMenu.style.right = "0"
        openMenu.style.display="none"
        closeMenu.style.display="block"

    }


    function handleCloseMenu(){

        const registerMenu = document.querySelector('.register-menu')
        const openMenu = document.querySelector('.open-menu-icon')
        const closeMenu = document.querySelector('.close-menu-icon')

        registerMenu.style.right = "-300px"
        openMenu.style.display="block"
        closeMenu.style.display="none"
    }

    return(
        <section className="register">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

                <ul className="register-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                    <Link to="/login" className="btn-login-link">Login</Link>
                </ul>

                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
            </nav>
            <div className="register-wrapper container">
                <div className="card-left">
                    <img src={registerimage}/>
                </div>
                <div className="card-right">
                    <h2>Sign up to access payment portal</h2>
                    <form>
                        <h4 className="message">{message}</h4>
                        <input type="text" placeholder="Create username" autoComplete="off" onChange={(e)=>{setUsername(e.target.value)}}/><br />
                        <input type="text" placeholder="Enter valid email address" autoComplete="off" onChange={(e)=>{setEmail(e.target.value)}}/><br />

                        <div className="form-input">
                           <input type={showPassword ? "text": "password"} placeholder="Create password" onChange={(e)=>{setPasswrd(e.target.value)}} />  <span onClick={hideshow}> {showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/>}</span>
                        </div>
       

                        <div className="form-input">
                              <input type={showPassword ? "text" : "password"} placeholder="Confirm password" onChange={(e)=>{setConfirmPassword(e.target.value)}}/> <span onClick={hideshow}> { showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/> }</span>
                        </div>
                      


                        <button onClick={handleRegister}>Create Account</button>
                        <div className="account-info"><p>Already have an account?</p> <Link to="/login" className="login-link">Login</Link></div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Register