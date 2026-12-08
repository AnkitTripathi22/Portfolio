'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { authStorage } from '@/utils/api';

export default function AppNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    setIsLoggedIn(!!authStorage.getToken());
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`glass-nav transition-all py-3 ${scrolled ? 'shadow-lg py-2' : ''}`}
    >
      <Container>
        <Link href="/" className="navbar-brand d-flex align-items-center gap-2 fw-bold fs-4 text-white text-decoration-none">
          <span className="p-1 px-2 rounded bg-dark border border-secondary text-primary font-monospace">
            &lt;/&gt;
          </span>
          <span className="gradient-text">DevPortfolio</span>
        </Link>
        <Navbar.Toggle aria-controls="main-navbar-nav" className="border-secondary text-white" />
        <Navbar.Collapse id="main-navbar-nav">
          <Nav className="ms-auto align-items-center gap-lg-3 gap-2 mt-3 mt-lg-0">
            <Nav.Link href="#about" className="text-secondary hover-white">
              About
            </Nav.Link>
            <Nav.Link href="#experience" className="text-secondary hover-white">
              Experience
            </Nav.Link>
            <Nav.Link href="#skills" className="text-secondary hover-white">
              Skills
            </Nav.Link>
            <Nav.Link href="#projects" className="text-secondary hover-white">
              Projects
            </Nav.Link>
            <Nav.Link href="#contact" className="text-secondary hover-white">
              Contact
            </Nav.Link>
            <Link
              href={isLoggedIn ? '/admin' : '/login'}
              className="btn btn-sm btn-cyber ms-lg-2 text-decoration-none text-white d-inline-flex align-items-center"
            >
              <i className={`bi ${isLoggedIn ? 'bi-speedometer2' : 'bi-lock-fill'} me-1`}></i>
              {isLoggedIn ? 'Dashboard' : 'Admin'}
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

