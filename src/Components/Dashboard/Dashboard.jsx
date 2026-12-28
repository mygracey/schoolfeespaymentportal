
import {FaBars,FaTimes,FaPrint} from "react-icons/fa"
import {Link,useNavigate} from "react-router-dom"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {onAuthStateChanged,signOut} from "firebase/auth"
import {db,auth} from "../FirebaseConfig.jsx"
import {useState,useEffect} from "react"
import {onValue,ref} from "firebase/database"

import "./Dashboard.css";

function Dashboard(){


function handleOpenMenu(){
    const dashboardMenu = document.querySelector('.dashboard-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    dashboardMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"
    
}

function handleCloseMenu(){

    const dashboardMenu = document.querySelector('.dashboard-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    dashboardMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"

}

const navigate = useNavigate()
const[user,setUser] = useState()
const[students,setStudents] = useState({})

useEffect(()=>{

    const unsubscribed = onAuthStateChanged(auth,(currentUser)=>{
        if(currentUser){
            setUser(currentUser)

            const studentDetailsRef = ref(db,`paymentdb/${currentUser.uid}/paymentfile`)

           onValue(studentDetailsRef,(snapshot)=>{
            const data = snapshot.val()
            console.log(data)

            if(data){
                setStudents(data)
            }
            else{
                setStudents({})
            }
           })

        }
        else{
            navigate("/logout")
        }
    })

},[])


useEffect(()=>{
    const unsubscribe = onAuthStateChanged(auth,(currentUser)=>{
        if(!currentUser){
            navigate("/login")
        }
    })
})

function handleLogout(){
    signOut(auth)

    navigate("/logout")
}




    return(
        <section className="dashboard">
            <nav className="container no-print">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="dashboard-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                    <Link to="/paymentgateway" className="link">SchoolFees Payment</Link>
                    <Link to="/logout" className="link btn-logout" onClick={handleLogout}>Logout</Link>
                </ul>
                
                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
            </nav>

        
 
               
               
                  <div className="welcome-bar container">
                <button className="btn-print"><FaPrint onClick={()=>window.print()}/> Print</button>
                <h2 className="welcome-text">{user?user.displayName:""}</h2>
               
                <div className="description-box">
                     {Object.entries(students).map(([id,student])=>{
                        return(
                            <ul key={id} className="dashboard-menu">

                                <h3>{student.studentName}</h3>
                                <p>{student.studentClass}</p>
                                <p>{student.academicSession}</p>

                            </ul>

                        )
                })}
                    {/* <h3>Name of Student</h3>
                    <p>Class of student</p>
                    <p>School session 2026/2027</p> */}

                    
                    
                </div>

                <div className="school-fees-summary">
                        <h2>School Fees Payment Summary</h2>
                   
                       {Object.entries(students).map(([id,student])=>{
                            return(
                                 <div className="summary-wrapper" key={id}>
                        <div className="card">
                            <h3>Total Amount Expected</h3>
                            <p className="figure">N{500000}</p>
                        </div>

                         
                        <div className="card">
                             <h3>Total Amount Paid</h3>
                             <p className="figure">N{student.amount}</p>
                        </div>

                        <div className="card">
                             <h3>Balance</h3>
                             <p className="figure">N{500000 - student.amount}</p>
                        </div>

                        <div className="card payment-status">
                             <h3>Status</h3>
                             {student.amount % 500000 == 0 ?  <p className="status" style={{color:'green'}}>Complete</p> :   <p className="status" style={{color:'red'}}>Incomplete</p>  }
                           
                        </div>

 
                        </div>
                            )
                       })}

                       

                        

                          
              
                    
                </div>
            </div>
            
          
        </section>
    )
}

export default Dashboard