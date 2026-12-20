import shilohlogo from "../../assets/shilohlogo-removebg.png"
import paymentwallet from "../../assets/paymentwallet-removebg.png"
import {FaBars, FaTimes,FaWallet} from "react-icons/fa"
import {Link} from "react-router-dom"


import "./Home.css"

function Home(){
    return(
        <section className="home">
            <nav className="container">
                <div className="logo">
                    <img src={shilohlogo} width="90"/>
                </div>

                <ul>
                       <Link to="/" className="link">Home</Link>
                        <Link to="/about" className="link">About</Link>
                        <Link to="/faq" className="link">FAQ</Link>
                        <Link to="/contact" className="link">Contact</Link>
                        <Link to="/register" className="btn-getstarted">Get started</Link>
                    </ul>
            </nav>

                <div className="container-wrapper container">
                    <div className="card-left">
                        <p className="intro-text">Shiloh International School, Abuja.</p>
                        <h1>School Fee Payments,Made Simple</h1>
                        <p className="proposal">A smarter, easier, and more convenient
                             way for parents and guardians to pay 
                             school fees and keep track of their
                              children's payment records.</p>
                              <a href="/register" className="btn-home">Get started</a>
                    </div>
                    <div className="card-right">
                        <img src={paymentwallet} className="payment-wallet"/>
                    </div>
                </div>

        </section>
    )
}

export default Home