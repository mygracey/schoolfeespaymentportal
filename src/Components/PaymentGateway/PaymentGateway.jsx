
import {FaBars,FaTimes} from "react-icons/fa"
import {Link,useNavigate} from "react-router-dom"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {onAuthStateChanged,signOut} from "firebase/auth"
import {useState,useEffect} from "react"
import {db,auth} from "../FirebaseConfig.jsx"
import {set,ref,push} from "firebase/database"

import "./PaymentGateway.css"

function PaymentGateway(){

function handleOpenMenu(){

    const paymentMenu = document.querySelector('.payment-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    paymentMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"

}

function handleCloseMenu(){

    const paymentMenu = document.querySelector('.payment-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    paymentMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"

}

const navigate = useNavigate()
const[user,setUser] = useState("")
const[studentName,setStudentName] = useState("")
const[studentClass,setStudentClass] = useState("")
const[academicSession,setAcademicSession] = useState("")
const[term,setTerm] = useState("")
const[cardNo,setCardNo] = useState(0)
const[cvv,setCvv] = useState(0)
const[amount,setAmount] = useState(0)
const[message,setMessage] = useState("")



function handleSignout(){
    signOut(auth)
    navigate("/logout")
}


useEffect(()=>{
    const unsubscribed = onAuthStateChanged(auth,(currentUser)=>{
        if(currentUser){
            setUser(currentUser)
        }
        else{
            navigate("/login")
        }

    })

    return ()=>unsubscribed()

},[])


function handlePayment(e){
    e.preventDefault()

    const user = auth.currentUser.uid

    console.log(user)

    const paymentDbRef = ref(db,`paymentdb/${user}/paymentfile`)

    const newPaymentRef = push(paymentDbRef)

    set(newPaymentRef,{
        studentName:studentName,
        studentClass:studentClass,
        academicSession:academicSession,
        term:term,
        CardNo:cardNo,
        cvv:cvv,
        amount:amount
    })

    setMessage("Payment successful...redirecting you to your Dashboard.")

    setTimeout(()=>{
        navigate("/dashboard")
    },3000)


}

    return(
        <section className="paymentgateway">
            
               <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="payment-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                    <Link to="/dashboard" className="link">Dashboard</Link>
                    <Link to="/logout" className="link btn-logout" onClick={handleSignout}>Logout</Link>
                </ul>

                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
                
            </nav>
            
            <div className="paymentgateway-container">
              
                    <h2>Welcome {user ? user.displayName:""}</h2>
                    <p style={{color:'red'}} className="info-text-top">Please note: this is just a payment simulation. No real transaction!. Expected Amount to pay is 500000</p>

                    <p className="info-text">Proceed now to make school fees payment. Please note that all outstanding school fees debt should be paid on or before the 3rd week of resumption.</p>


                    <form>
                        <h3>{message}</h3>
                        <input type="text" placeholder="Student's full name" onChange={(e)=>{setStudentName(e.target.value)}} autoComplete="off" required/><br />
                        <input type="text" placeholder="Class of student eg Jss 2" onChange={(e)=>{setStudentClass(e.target.value)}} autoComplete="off" required/><br />
                        <input type="text" placeholder="Academic session eg 2026/2027" onChange={(e)=>setAcademicSession(e.target.value)} autoComplete="off" required/><br />
                        <input type="text" placeholder="School term eg 1st, 2nd or 3rd" onChange={(e)=>setTerm(e.target.value)} autoComplete="off" required/><br />
                        <input type="number" placeholder="Enter card no. 0000 0000 0000 0000" onChange={(e)=>{setCardNo(e.target.value)}} autoComplete="off" required/><br />
                        <input type="number" placeholder="Enter Cvv no. 000" onChange={(e)=>{setCvv(e.target.value)}} autoComplete="off" required/><br />
                        <input type="number" placeholder="Enter amount to pay" onChange={(e)=>{setAmount(e.target.value)}} autoComplete="off" required/><br />
                        <button onClick={handlePayment}>Pay school fees</button>
                    </form>
            </div>
          
        </section>
    )

}

export default PaymentGateway