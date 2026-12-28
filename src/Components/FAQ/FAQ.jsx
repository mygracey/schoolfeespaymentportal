import schoollogo from "../../assets/shilohlogo-removebg.png"
import {Link} from "react-router-dom"
import {useState} from "react"
import {questions} from "../data.jsx"
import {FaChevronDown,FaChevronUp,FaBars,FaTimes} from "react-icons/fa"

import "./FAQ.css"

function FAQ(){

const[openIndex,setOpenIndex] = useState(null)


function handleOpenMenu(){
    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const faqMenu = document.querySelector('.faq-menu')

    faqMenu.style.right="0"
    closeMenu.style.display="block"
    openMenu.style.display="none"


}

function handleCloseMenu(){

    const openMenu = document.querySelector('.open-menu-icon')
    const closeMenu = document.querySelector('.close-menu-icon')
    const faqMenu = document.querySelector('.faq-menu')

    faqMenu.style.right="-300px"
    closeMenu.style.display="none"
    openMenu.style.display="block"


}




    return(
        <section className="faq">
            <nav className="container">
                <div className="logo">
                    <img src={schoollogo} width="90"/>
                </div>

               
                <ul className="faq-menu">
                    <Link to="/" className="link">Home</Link>
                    <Link to="/about" className="link">About</Link>
                    <Link to="/faq" className="link">FAQs</Link>
                    <Link to="/contact" className="link">Contact</Link>
                </ul>
                
                <FaBars className="open-menu-icon" onClick={handleOpenMenu}/>
                <FaTimes className="close-menu-icon" onClick={handleCloseMenu}/>
            </nav>

           <div className="faq-container">
            <h2>Frequently Asked Questions</h2>

                {questions.map((item,index)=>{
                   return(
                    <div className="faq-box" key={index}  onClick={()=>{setOpenIndex(openIndex === index ? null : index)}}>
                        <div className="info">
                             <h4 className="questions">{item.question}</h4>

                        {openIndex === index ? <p className="faq-answer">{item.answer}</p> : null}

                        </div>
                       
                        {openIndex === index ? <FaChevronUp className="chevron-icon"/> : <FaChevronDown className="chevron-icon"/>}
                        
                        
                    </div>
                   )
                })}

           </div>
        </section>
    )
}

export default FAQ