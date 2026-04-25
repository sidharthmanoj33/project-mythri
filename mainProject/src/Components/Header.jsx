import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link } from 'react-router-dom';  // ✅ Import Link
import img2 from '../assets/logo2.png';

function Header() {
  return (
  <div className='container w-100 '>
       <Navbar style={{height:'80px'}} bg="primary" variant="dark" expand="lg" fixed="top">
      <Container>
        <Navbar.Brand href="/">
          <img style={{ width: '90px', height: '90px' }} src={img2} alt="Logo" />
          <span className="fw-bold" style={{ fontFamily: "Roboto, sans-serif" }}>Maitri</span>
        </Navbar.Brand>
        <Nav className="ms-auto">
          <Nav.Link as={Link} to="/">Home</Nav.Link>
          <Nav.Link as={Link} to="/community">Community</Nav.Link> 
          <Nav.Link as={Link} to="/gallery">gallery</Nav.Link> 
        </Nav>
      </Container>
    </Navbar>
  </div>
  ); 
}

export default Header;
