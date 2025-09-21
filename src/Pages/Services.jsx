import React from "react";
import Navbar from "../MyComponent/Navbar.jsx";
 import Ocean from "./Ocean.jsx"
import Transportation from "./Transportation.jsx";
import Land from "./Land.jsx";
import Secure from "./Secure.jsx";
import Apartment from  "./Apartment.jsx";
import Countries from "./Countries.jsx";
import Dollar from "./Dollar.jsx";
import Estimate from "./Estimate.jsx";
import Footer from "./Footer.jsx";
import Air from "./Air.jsx";
function Services(){
    return(
        <>
          <Navbar/>
 <Ocean/>
  <Transportation/>
  <Air/>
  <Secure/>
  <Apartment/>
  <Countries/>
  <Dollar/>
  <Estimate/>
  <Footer/>

        </>
    )
}
export default Services;