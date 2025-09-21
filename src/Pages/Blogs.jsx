import React from "react"
import Navbar from "../MyComponent/Navbar"
import Travel from "./Travel"
import Estimate from "./Estimate"
import Footer from "./Footer";

import GoogleList from "./GoogleList";
function Blogs(){
    return(
        <>
        <Navbar/>
        <Travel/>
        <GoogleList/>
        <Estimate/>
        <Footer/>
        
        </>
    )
}
export default Blogs;