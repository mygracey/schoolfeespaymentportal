import shilohlogo from "../../assets/shilohlogo-removebg.png"
import paymentwallet from "../../assets/paymentwallet-removebg.png"
import {FaBars, FaTimes,FaWallet} from "react-icons/fa"
import {Link,useNavigate} from "react-router-dom"


import "./Home.css"

function Home(){
    const navigate = useNavigate()

function handleOpenMenu(){
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const homeMenu = document.querySelector('.home-menu')

    homeMenu.style.right="0"
    closeMenu.style.display="block"
    openMenu.style.display="none"


}

function handleCloseMenu(){

    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const homeMenu = document.querySelector('.home-menu')

    homeMenu.style.right="-300px"
    closeMenu.style.display="none"
    openMenu.style.display="block"


}

function handleGetStarted(){
    navigate("/login")
}
    return(
        <section className="home">
            <nav className="container">
                <div className="logo">
                    <img src={shilohlogo} width="90"/>
                </div>

                <ul className="home-menu">
                       <Link to="/" className="link">Home</Link>
                        <Link to="/about" className="link">About</Link>
                        <Link to="/faq" className="link">FAQs</Link>
                        <Link to="/contact" className="link">Contact</Link>
                        <Link to="/register" className="btn-getstarted">Get started</Link>
                    </ul>

                    <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                    <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
            </nav>

                <div className="container-wrapper container">
                    <div className="card-left">
                        <p className="intro-text">Shiloh International School, Abuja.</p>
                        <h1>School Fee Payments,Made Simple</h1>
                        <p className="proposal">A smarter, easier, and more convenient
                             way for parents and guardians to pay 
                             school fees and keep track of their
                              children's payment records.</p>
                              <button className="btn-home" onClick={handleGetStarted}>Get started</button>
                    </div>
                    <div className="card-right">
                        <img src={paymentwallet} className="payment-wallet"/>
                    </div>
                </div>

        </section>
    )
}

export default Home