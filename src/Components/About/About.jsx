import staffmeeting from "../../assets/staff-meeting.jpg"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {Link} from "react-router-dom"
import {FaBars,FaTimes} from "react-icons/fa"

import "./About.css"

function About(){

function handleOpenMenu(){
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const aboutMenu = document.querySelector('.about-menu')

    aboutMenu.style.right="0"
    closeMenu.style.display="block"
    openMenu.style.display="none"


}

function handleCloseMenu(){

    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const aboutMenu = document.querySelector('.about-menu')

    aboutMenu.style.right="-300px"
    closeMenu.style.display="none"
    openMenu.style.display="block"


}


    return(
        <section className="about">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="about-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                </ul>

                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
                
            </nav>

            <div className="about-container container">
                <div className="card-left">
                    <h2>About Us</h2>
                    <h4>Welcome to Shiloh School Fees Payment Portal</h4>
                    <p className="para">At Shiloh International School, Abuja, we believe that managing school payments should be simple, convenient, and stress-free. 
                       Our School Fees Payment Portal was designed to provide parents and guardians with a seamless and secure way to manage their children's school fee payments
                       without the inconvenience of lengthy administrative processes.</p>

                    <p className="para">We are committed to promoting transparency, efficiency, and better communication between the school and our parent community.</p>


                    <p className="para">Our goal is to make every payment experience straightforward, accessible, and reliable, allowing parents to focus on what matters most: their children's education and developemnt.
                        
                    </p>

                    <h4>Shiloh International School, Abuja - Making school fees payment simpler, one step at a time.</h4>
                       



                    
                </div>
                <div className="card-right">
                    <img src={staffmeeting} className="staffmeeting"/>
                </div>
            </div>
        </section>
    )
}

export default About