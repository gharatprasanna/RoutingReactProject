import React from "react";

import Contact1st from "./Contact1st";
import Estimate from "./Estimate.jsx";
import Footer from "./Footer.jsx";
import Navbar from "../MyComponent/Navbar.jsx";
function Contact(){
    return(
        <>
     <Navbar/>
        <Contact1st/>
        <Estimate/>
        <Footer/>
        </>
    )
}
export default Contact;