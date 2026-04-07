import React from 'react';
import Header from '../header/header';
import Footer from '../footer/footer';
import './contactpage.css'

function ContactPage(){
    return (
        <div className="contactDiv">
            
            <Header />
            
                <div className="containedform">    
                    
                <form className="contactform" onSubmit={(e) => (
                    e.preventDefault()
                )}>
                    <h3>Contact me here!</h3>
                    <input type="text" placeholder="Name" className="nameField" required/><br/>
                    
                    <input type="text" placeholder="Email" className="emailField" required/><br/>
                    
                    <input type="text" placeholder="Inquiry" className="inquiryField" required/><br/>
                    <button type="submit">Submit</button>
                </form>
                </div>
            <Footer />
        </div>
    );
}

export default ContactPage;
