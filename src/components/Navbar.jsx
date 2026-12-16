import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import React, { useContext, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import {CartContext} from './CartContext';
import { FiPhone } from "react-icons/fi";
import { LuGlobe } from "react-icons/lu";
import { SlBasket } from "react-icons/sl"; 
import { IoSearch } from "react-icons/io5";




function BasicExample() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const {cartItems} = useContext(CartContext);
  const cartCount = cartItems.reduce(
    (sum, item) => sum + (item.quantity || item.persons || 1),
    0
  );
 
  const toggleMenu = () => setIsMenuOpen(prev => !prev);
  const closeMenu = () => setIsMenuOpen(false);
  

  return (<>
 <div className="nav-wrapper bg-dark text-light">
  <Navbar expand="lg" className="navbar">
     <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
       <Navbar.Collapse className='navbar-collapse1' id="basic-navbar-nav">
         <Nav.Link as={Link} to="">
            <div className='d-lg-flex text-light'>
             <i className='call-phone'><FiPhone /></i><p style={{marginLeft:"5px",fontSize:"20px"}}>Call Anytime</p>            
             </div>
             <p className='ms-2 text-white'>010 9040 9021</p>
         </Nav.Link>
         <Nav.Link as={Link} to="">
          <h1 className='text-light me-5'>FLY<span className='text-danger' style={{color:"#f2f55"}}>N</span>EST</h1> 
         </Nav.Link>
         <Nav.Link as={Link} to="cart">
           <div className='d-flex text-light' style={{marginRight:"8%"}}>
              <i><LuGlobe /></i><p>English</p>
              <i style={{fontSize:"30px"}} className='ms-3'><SlBasket /></i><span className='cart-count'>{cartCount}</span>
             </div>
         </Nav.Link>
         <Nav.Link as={Link} to="">
          <button className='btn btn-custome sign-up text-white rounded-5 px-3 py-2 fs-6 fw-sewibold'>Sign Up</button>
         </Nav.Link>
       </Navbar.Collapse>            
      </Container>
      
    </Navbar>
    <Navbar expand="lg" className="navbar">
      <Container>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse className='nav-menu' id="basic-navbar-nav">
          <Nav className="me-auto">        
            <Nav.Link as={Link} to="">Home</Nav.Link>
            <Nav.Link as={Link} to="/tours">Tours</Nav.Link>
            <Nav.Link as={Link} to="/hotel">Hotels</Nav.Link>
            <Nav.Link as={Link} to="/transports">Transports</Nav.Link>
            <Nav.Link as={Link} to="/restaurants">Restaurants</Nav.Link>
            <Nav.Link as={Link} to="/about">About</Nav.Link>
            <Nav.Link as={Link} to="/blog">News</Nav.Link>
            <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            <Nav.Link className='' as={Link} to="">
             <div className="nav-input-box d-none d-lg-flex align-items-center justify-content-start ">
              <i className=''><IoSearch /></i>
              <input type="text" className='form-control w-100' placeholder='Destinations, Attraction' />
             </div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
    </div>
 </> );
}

export default BasicExample;