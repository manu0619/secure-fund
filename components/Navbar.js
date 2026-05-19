import React, { useState, useEffect } from 'react';
import { Container, Button } from 'semantic-ui-react';
import Link from 'next/link';
import Metamask from './Metamask';
import { useRouter } from 'next/router';

const Navbar = () => {
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check if user is logged in via localStorage
    const email = localStorage.getItem('email');
    setIsLoggedIn(!!email);
  }, []);

  const logout = () => {
    localStorage.clear();
    setIsLoggedIn(false);
    router.push('/');
  };

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <div>
      <nav className="navbar">
        <Container>
          <div className="nav-container">
            <Link href="/" className="nav-logo">
              SecureFund
            </Link>

            {/* Hamburger Icon */}
            <div className="hamburger" onClick={toggleMenu}>
              <span className="bar"></span>
              <span className="bar"></span>
              <span className="bar"></span>
            </div>

            {/* Navigation Menu */}
            <ul className={`nav-menu ${menuOpen ? 'active' : ''}`}>
              <li className="nav-item">
                <Link href="/projects/new" className="nav-links">
                  Create Project
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/projects/open" className="nav-links">
                  View Project
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/projects/reportmain" className="nav-links">
                  Report
                </Link>
              </li>
              <li className="nav-item">
                <Link href="/projects/working" className="nav-links">
                  Working
                </Link>
              </li>
              <li className="nav-item-connect">
                <Metamask />
              </li>
              {isLoggedIn ? (
                <li className="nav-item-connect">
                  <Button
                    onClick={logout}
                    compact
                    inverted
                    icon="sign-out"
                  ></Button>
                </li>
              ) : (
                <li className="nav-item-connect">
                  <Button color="blue" inverted>
                    <Link href="/projects/login" className="nav-links">
                      Login
                    </Link>
                  </Button>
                </li>
              )}
            </ul>
          </div>
        </Container>
      </nav>
    </div>
  );
};

export default Navbar;
