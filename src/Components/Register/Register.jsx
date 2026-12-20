import {useState} from "react"
import {FaEye,FaEyeSlash} from "react-icons/fa"
import registerimage from "../../assets/student2.jpg"
import schoollogo from "../../assets/shilohlogo-removebg.png"

import "./Register.css"

function Register(){
     
    const [showPassword,setShowPassword] = useState(false)
 

    function hideshow(){
        setShowPassword(!showPassword)
    }
   

    return(
        <section className="register">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>
            </nav>
            <div className="register-wrapper container">
                <div className="card-left">
                    <img src={registerimage}/>
                </div>
                <div className="card-right">
                    <h2>Sign up to access payment portal</h2>
                    <form>
                        <input type="text" placeholder="Create username" autoComplete="off"/><br />
                        <input type="text" placeholder="Enter valid email address" autoComplete="off"/><br />

                        <div className="form-input">
                           <input type={showPassword ? "text": "password"} placeholder="Create password" />  <span onClick={hideshow}> {showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/>}</span>
                        </div>
       

                        <div className="form-input">
                              <input type={showPassword ? "text" : "password"} placeholder="Confirm password" /> <span onClick={hideshow}> { showPassword ? <FaEye className="input-icon"/> : <FaEyeSlash className="input-icon"/> }</span>
                        </div>
                      


                        <button>Create Account</button>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Register