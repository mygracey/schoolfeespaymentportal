
import {FaBars,FaTimes} from "react-icons/fa"
import {Link} from "react-router-dom"
import schoollogo from "../../assets/shilohlogo-removebg.png"

import "./LogoutPage.css"
function LogoutPage(){



function handleOpenMenu(){
    const logoutMenu = document.querySelector('.logout-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    logoutMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"

}


function handleCloseMenu(){
    const logoutMenu = document.querySelector('.logout-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    logoutMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"

}
    return(
        <section className="logoutpage">
            <nav className="container">
                
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="logout-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                    
                </ul>
                
                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
            
            </nav>

            <div className="logoutpage-container">
                 <h2>You are Logged Out.</h2>
                 <Link to="/login" className="login-link">Login again?</Link>
            </div>
           
        </section>
    )
}

export default LogoutPage