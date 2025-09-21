import React from 'react';
import {Link} from "react-router-dom";

import "./Hero.css"
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../../node_modules/bootstrap/dist/js/bootstrap.bundle.js";

function Navbar(){
    return(
        <>
        <section >
<div className='Line d-md-flex justify-content-between align-items-center w-100 '>
  <div className='d-block'>
  <img src="/images/logo (9).png" alt=""  />
  </div>
  <div className='d-md-flex justify-content-between align-items-center w-80 d-none d-md-block d-lg-block '>
 <a href="" className='com'><i class="fa-solid fa-envelope"> </i>info@docmed.com</a>
 <a href="" className='com'><i class="fa-solid fa-phone"></i> 1601-609 6780</a>
<button type='button' className='Get'> Get Free Quote</button>

  </div>
 
</div>

<nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <div className="   hero">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav  d-md-flex justify-content-between  justify-content-center w-100">
        <li className="nav-item">
          <Link to="/" className="nav-link active" >Home</Link>
        </li>
        <li className="nav-item">
        <Link to="/Services" className="nav-link " >Services</Link>
        </li>
          <li className="nav-item">
        <Link to="/About" className="nav-link " >About</Link>
        </li>
         
        <li className="nav-item dropdown">
          <Link  to="#" className="nav-link dropdown-toggle"  role="button" data-bs-toggle="dropdown" >
            Pages
          </Link>
          <ul className="dropdown-menu">
            <li><Link className="dropdown-item" to="/ServicesDetails">Service Details</Link></li>
            <li><Link className="dropdown-item" to="/Elements">Elements</Link></li>
          
          </ul>
        </li>
        <li className="nav-item dropdown">
          <Link to="#" className='nav-link dropdown-toggle' role="button" data-bs-toggle="dropdown">Blogs</Link>
          <ul className='dropdown-menu'>
            <li><Link to="/Blogs"className='dropdown-item'>Blogs</Link></li>
            <li ><Link to="/SingleBlogs"className='dropdown-item'>Single Blogs</Link></li>
          </ul>
        </li>
        <li className="nav-item">
          <Link to="/Contact" className="nav-link " >Contact</Link>
        </li>
      </ul>
   
    </div>
    </div>
      <div className='search_btn'>
            <a data-toggle="modal" data-target="#exampleModalCenter" href="#">
          <i class="fa-solid fa-magnifying-glass"></i>
                </a>
          </div>
  </div>
 
</nav>
</section>
        
      
        </>
    )
}
export default Navbar;