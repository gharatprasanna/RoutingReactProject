import React from "react";
import Navbar from "../MyComponent/Navbar";
 import OceanFreight from "./OceanFreight";
 import Ask from "./Ask";
import Estimate from "./Estimate";
import Footer from "./Footer";
function ServicesDetails(){
    return(
        <>
     <Navbar/>
     <OceanFreight/>
     <Ask/>
     <Estimate/>
     <Footer/>
     
        </>
    )
}
export default ServicesDetails;