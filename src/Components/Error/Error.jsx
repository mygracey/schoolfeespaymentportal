import {Link} from "react-router-dom";
import {FaBars,FaTimes} from "react-icons/fa"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import errorImage from "../../assets/error.jpg"

import "./Error.css"

function Error(){

function handleOpenMenu(){
    const errorMenu = document.querySelector('.error-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    errorMenu.style.right="0"
    openMenu.style.display="none"
    closeMenu.style.display="block"

}


function handleCloseMenu(){
    const errorMenu = document.querySelector('.error-menu')
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')

    errorMenu.style.right="-300px"
    openMenu.style.display="block"
    closeMenu.style.display="none"

}
    return(
        <section className="error">
                <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="error-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                </ul>

                    <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                    <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>                    

            </nav>

            <div className="error-wrapper container">

                <div className="card-left">
                    <img src={errorImage} className="error-image"/>
                </div>

                <div className="card-right">
                    <p>Sorry, page can not be found! Try again later or it may just be that the page does not exist on this website.</p>
                </div>

            </div>

        </section>
    )
}

export default Error