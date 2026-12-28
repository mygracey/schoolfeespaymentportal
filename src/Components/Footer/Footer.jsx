
import {FaLock} from "react-icons/fa"
import schoollogo from "../../assets/shilohlogo-removebg.png"
import "./Footer.css"

function Footer(){
    return(
        <section className="footer">

            <ul>
                <li>&copy; ShilohPaymentPortal</li> 
              
                <li><p className="secure-payment"><FaLock className="falock"/>Secure Payments</p></li>
            </ul>

        </section>
    )
}

export default Footer