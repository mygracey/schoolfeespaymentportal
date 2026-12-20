import {useState} from "react"
import {FaEye,FaEyeSlash} from "react-icons/fa"
import loginimage from "../../assets/student1.jpg"
import schoollogo from "../../assets/shilohlogo-removebg.png"

import "./Login.css"

function Login(){
const[showPassword,setShowPassword] = useState(false)


function hideshow(){
    setShowPassword(!showPassword)
}

    return(
        <section className="login">
             <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>
            </nav>
            <div className="login-wrapper container">
                <div className="card-left">
                    <img src={loginimage}/>
                </div>
                <div className="card-right">
                    <h2>Sign in to access payment portal</h2>
                    <form>
                        <input type="text" placeholder="Enter username" autoComplete="off"/><br />
                        
                        <div className="form-input">
                           <input type={showPassword ? "text" : "password"} placeholder="Enter password" /> <span onClick={hideshow}>{showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/>} </span>
                        </div>
                        

                        <button>Login</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Login