'use client';
import React, { useEffect } from 'react';
import Logo from '@/components/common/Logo';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#research', label: 'Research' },
  { href: '#portfolio', label: 'Projects' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#blog', label: 'Blog' },
  // Only in the phone menu: wider screens show the "Let's contact" button.
  { href: '#contact', label: 'Contact', phoneOnly: true },
];

// `home` is the path to the home page when the menu is shown on another page.
function Navbar({ home = '' }) {
  function handleScroll() {
    const bodyScroll = window.scrollY;
    const navbar = document.querySelector('.navbar');

    if (bodyScroll > 300) navbar.classList.add('nav-scroll');
    else navbar.classList.remove('nav-scroll');
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  function handleToggleNav() {
    const nav = document.querySelector('.navbar .navbar-collapse');
    if (nav.classList.contains('show')) {
      nav.classList.remove('show');
    } else {
      nav.classList.add('show');
    }
  }

  return (
    <nav className="navbar navbar-expand-lg bord blur">
      <div className="container o-hidden">
        <a className="logo kk-logo" href={`${home}#home`} aria-label="Kishan Kachhadiya, home">
          <Logo />
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-toggle="collapse"
          data-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
          onClick={handleToggleNav}
        >
          <span className="icon-bar">
            <i className="fas fa-bars"></i>
          </span>
        </button>

        <div
          className="collapse navbar-collapse justify-content-center"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav">
            {links.map((link) => (
              <li className={`nav-item${link.phoneOnly ? ' d-lg-none' : ''}`} key={link.href}>
                <a className="nav-link" href={`${home}${link.href}`}>
                  <span className="rolling-text">{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="contact-button">
          <a
            href="#contact"
            className="butn butn-sm butn-bg main-colorbg radius-5"
          >
            <span className="text">Let&apos;s contact</span>
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
