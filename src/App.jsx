
import React from "react"
import {Routes,Route} from 'react-router-dom';
import Navbar from "./MyComponent/Navbar";
import Home from "./Pages/Home";
import Services from "./Pages/Services";
import About from "./Pages/About";
import Pages from "./Pages/Pages";
import Contact from "./Pages/Contact";
import Blogs from "./Pages/Blogs";
import ServicesDetails from "./Pages/ServicesDetails";


function App() {


  return (
    <>

  <Routes>
   
    <Route path="/" element={<Home/>}></Route>
     <Route path="/Services" element={<Services/>}></Route>
     <Route path="/About" element={<About/>}></Route>
     <Route path="/Pages" element={<Pages/>}></Route>
     <Route path="/ServicesDetails" element={<ServicesDetails/>}></Route>
     <Route path="/Blogs" element={<Blogs/>}></Route>
       <Route path="/Contact" element={<Contact/>}></Route>
  </Routes>

    </>
  )
}

export default App
