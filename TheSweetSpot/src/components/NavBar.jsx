import React, { useState } from 'react';
import {
  Collapse,
  Navbar,
  NavbarToggler,
  NavbarBrand,
  Nav,
  NavItem,
  NavLink,
} from 'reactstrap';
import './NavBar.css';

function NavBar(args) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  return (
    <Navbar color="light" light expand="md" {...args}>
      <NavbarBrand href="/" className="navbar-brand-custom"><img src="/src/assets/logo.png" alt="The Sweet Spot Logo" className="navbar-logo" /> The Sweet Spot</NavbarBrand>
      <NavbarToggler onClick={toggle} />
      <Collapse isOpen={isOpen} navbar>
        <Nav className="ms-auto" navbar>
          <NavItem>
            <NavLink href="/" className="nav-link-custom">Home</NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/wishlist" className="nav-link-custom">
              ❤️ Wishlist (0)
            </NavLink>
          </NavItem>
          <NavItem>
            <NavLink href="/cart" className="nav-link-custom">
              🛒 Cart (0)
            </NavLink>
          </NavItem>
          <NavItem>
            <button className="login-register-btn">Login / Register</button>
          </NavItem>
        </Nav>
      </Collapse>
    </Navbar>
  );
}

export default NavBar;