import {useState} from "react"
import {FaWhatsapp,FaPhone,FaLocationDot} from "react-icons/fa6"
import {FaBars,FaTimes} from "react-icons/fa"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import {Link} from "react-router-dom"

import "./Contact.css"

function Contact(){

function handleOpenMenu(){
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const contactMenu = document.querySelector('.contact-menu')

    contactMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"

}

function handleCloseMenu(){
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const contactMenu = document.querySelector('.contact-menu')

    contactMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"
}



 const [result, setResult] = useState("");

 const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "d8791e4c-7cba-4570-8701-2b42d42f6c6e");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      event.target.reset();
    } else {
      setResult("Error");
    }


}

    return(
        <section className="contact">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="contact-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                </ul>

                    <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                    <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>                    

            </nav>

            <div className="contact-container container">
                <div className="info-box">
                    <div className="text-box"><div className="circle"><FaPhone className="info-box-icon"/></div> <p>00011122200</p></div>
                    <div className="text-box"><div className="circle"><FaWhatsapp className="info-box-icon"/></div><p> 00011122201</p></div>
                    <div className="text-box"><div className="circle"><FaLocationDot className="info-box-icon"/></div><p> 123 Demo Street</p></div>
                </div>
            


            <form onSubmit={onSubmit}>
                <input type="text" placeholder="Your full name" name="name" autoComplete="off" required/><br />
                <input type="text" placeholder="Your email address" name="email" autoComplete="off" required/><br />
                <input type="text" placeholder="Your mobile no." name="mobile no." autoComplete="off" required/><br />

                <textarea placeholder="Leave a message here..." name="message" autoComplete="off" required></textarea>

                <button>Send my message</button> 
                <p className="message-result">{result}</p>                
                
            </form>

            </div>
            
        </section>
    )
}

export default Contact