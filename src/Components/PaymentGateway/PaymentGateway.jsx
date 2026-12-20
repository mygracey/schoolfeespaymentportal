

import schoollogo from "../../assets/shilohlogo-removebg.png"
import "./PaymentGateway.css"

function PaymentGateway(){

    return(
        <section className="paymentgateway">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>
            </nav>
            <h2>Welcome Mr. Kelvin Otoo</h2>
            <p>Proceed now to make school fees payment. Please note that all outstanding school fees debt should be paid on or before the 3rd week of resumption.</p>


            <form>
                <input type="text" placeholder="Student's full name" /><br />
                <input type="text" placeholder="Class of student eg Jss 2" /><br />
                <input type="text" placeholder="Academic session eg 2026/2027" /><br />
                <input type="text" placeholder="School term eg 1st, 2nd or 3rd" /><br />
                <p>Pay with credit or debit card</p>
                <p>Enter card number</p>
                <input type="number" placeholder="0000 0000 0000 0000" /><br />
                <p>Enter card Cvv</p>
                <input type="number" placeholder="000" /><br />

                <input type="number" placeholder="Enter amount to pay" /><br />
                <button>Pay school fees</button>
            </form>
        </section>
    )

}

export default PaymentGateway