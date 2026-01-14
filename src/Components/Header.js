import React from 'react';

export default function Header() {
  return (
    <header>
      <a href="#" className="logo">Foods</a>
      <div className="menu-icon">
        <i className="fa fa-bars" aria-hidden="true"></i>
      </div>
      <ul className="navbar">
        <li><a href="/login">Login</a></li>
        <li><a href="/">Home</a></li>
        <li><a href="/about">About</a></li>
        <li><a href="/menu">Menu</a></li>
        <li><a href="/services">Services</a></li>
        <li><a href="/contact">Contact</a></li>
        
      </ul>
    </header>
  );
}
