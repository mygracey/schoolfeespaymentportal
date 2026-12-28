import schoollogo from "../../assets/shilohlogo-removebg.png"

import "./Navbar.css"
function Navbar(){
    return(
        <section className="navbar">
              <nav className="container">
                <div className="logo">
                    <img src={shilohlogo} width="90"/>
                </div>

                <ul>
                       <Link to="/" className="link">Home</Link>
                        <Link to="/about" className="link">About</Link>
                        <Link to="/faq" className="link">FAQs</Link>
                        <Link to="/contact" className="link">Contact</Link>
                        <Link to="/register" className="btn-getstarted">Get started</Link>
                    </ul>
            </nav>
        </section>
    )
}

export default Navbar