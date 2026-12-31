'use client';
import React, { useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import ExtLink from '@/components/common/ExtLink';
import { links, results } from '@/data/profile';

function Header() {
  useLayoutEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo('.header', { y: 200 }, { y: 0 }, '+=2.5');
    tl.fromTo(
      '.header .container',
      { opacity: 0, translateY: 40 },
      { opacity: 1, translateY: 0 },
      '-=0'
    );

    return () => tl.kill();
  }, []);

  return (
    <div id="home" className="header header-personal valign kk-hero">
      <div className="container ontop">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <div className="caption">
              <h1 className="fw-700 mb-10">
                I&apos;m Kishan <span className="main-color">Kachhadiya</span>
              </h1>
              <h3>AI/ML engineer</h3>
              <p className="kk-hero-text mt-30">
                I build speech, translation and retrieval systems, from research
                papers to apps that run offline on a phone.
              </p>
              <div className="kk-actions mt-40">
                <a href="#contact" className="butn butn-md butn-bg main-colorbg radius-30">
                  <span className="text">Contact me</span>
                </a>
                <ExtLink href={links.cv} className="butn butn-md butn-bord radius-30">
                  <span className="text">Resume</span>
                </ExtLink>
                <ExtLink href={links.github} className="kk-icon-link">
                  <i className="ti-github" aria-hidden="true"></i> GitHub
                </ExtLink>
                <ExtLink href={links.linkedin} className="kk-icon-link">
                  <i className="ti-linkedin" aria-hidden="true"></i> LinkedIn
                </ExtLink>
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="kk-results">
              <h2 className="kk-results-title">AI competition results</h2>
              <p className="kk-results-note">
                Teams solve the same problem and are ranked on the same test.
              </p>
              <ul className="rest">
                {results.map((item) => (
                  <li key={item.title}>
                    <span className="kk-place">{item.place}</span>
                    <span>
                      <strong>{item.title}</strong>
                      <small>{item.detail}</small>
                    </span>
                  </li>
                ))}
              </ul>
              <a href="#research" className="kk-link">
                Papers and sources
              </a>
            </div>
          </div>
        </div>
        <div className="info d-flex align-items-center mt-80">
          <div className="item">
            <h6 className="sub-title mb-10">Email :</h6>
            <span className="p-color">kishankachhadiya823@gmail.com</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Phone :</h6>
            <span className="p-color">+91 9328308575</span>
          </div>
          <div className="item">
            <h6 className="sub-title mb-10">Address :</h6>
            <span className="p-color">Gandhinagar, Gujarat, India</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Header;
