
import schoollogo from "../../assets/shilohlogo-removebg.png"
import "./Dashboard.css";

function Dashboard(){
    return(
        <section className="dashboard">
            <nav className="container">
                <img src={schoollogo} width="90"/>
            </nav>
            <div className="welcome-bar container">
                <h2 className="welcome-text">Welcome Mr. Kelvin Otoo</h2>
                <div className="description-box">
                    <h3>Name of Student</h3>
                    <p>Class of student</p>
                    <p>School session 2026/2027</p>
                    
                </div>

                <div className="school-fees-summary">
                        <h2>School Fees Payment Summary</h2>
                    <div className="summary-wrapper">
                        <div className="card">
                            <h3>Total Amount Expected</h3>
                            <p className="figure">0</p>
                        </div>

                        <div className="card">
                             <h3>Total Amount Paid</h3>
                             <p className="figure">0</p>
                        </div>

                        <div className="card">
                             <h3>Balance</h3>
                             <p className="figure">0</p>
                        </div>

                        <div className="card payment-status">
                             <h3>Status</h3>
                             <p className="status">Complete</p> 
                        </div>
                    </div>
                    
                </div>
            </div>
        </section>
    )
}

export default Dashboard