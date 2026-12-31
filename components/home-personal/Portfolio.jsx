'use client';
import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ExtLink from '@/components/common/ExtLink';
import ProjectPanel from '@/components/home-personal/ProjectPanel';
import { links, moreProjects, projects } from '@/data/profile';

function Portfolio() {
  function Playing() {
    gsap.registerPlugin(ScrollTrigger);

    const cards = document.querySelectorAll('.cards .card-item');
    let stickDistance = 0;

    const firstCardST = ScrollTrigger.create({
      trigger: cards[0],
      start: 'center center',
    });

    const lastCardST = ScrollTrigger.create({
      trigger: cards[cards.length - 1],
      start: 'bottom bottom',
    });

    cards.forEach((card, index) => {
      const scale = 1 - (cards.length - index) * 0.025;
      const scaleDown = gsap.to(card, {
        scale: scale,
        transformOrigin: '50% ' + (lastCardST.start + stickDistance),
      });

      ScrollTrigger.create({
        trigger: card,
        start: 'center center',
        end: () => lastCardST.start + stickDistance,
        pin: true,
        pinSpacing: false,
        ease: 'none',
        animation: scaleDown,
        toggleActions: 'restart none none reverse',
      });
    });
  }
  useEffect(() => {
    // Stacked cards hide each other's text on small screens, so keep them in
    // normal flow there.
    if (!window.matchMedia('(min-width: 992px)').matches) return;
    Playing();

    // Clean up function
    return () => {
      // Dispose GSAP ScrollTrigger instances
      ScrollTrigger.getAll().forEach((instance) => instance.kill());
    };
  }, []);
  return (
    <section id="portfolio" className="work-card section-padding pb-0">
      <div className="container">
        <div className="sec-head mb-80">
          <div className="d-flex align-items-center">
            <h3 className="fw-600 fz-50 text-u">
              Selected <span className="fw-200">Projects.</span>
            </h3>
            <div className="ml-auto vi-more">
              <ExtLink href={links.github} className="butn butn-sm butn-bord radius-30">
                <span>All on GitHub</span>
              </ExtLink>
            </div>
          </div>
        </div>
        <div className="cards">
          {projects.map((project) => (
            <div className="card-item sub-bg" key={project.title}>
              <div className="row">
                <div className="col-lg-5">
                  <div className="cont">
                    <div>
                      <div className="mb-15">
                        {project.tags.map((tag) => (
                          <span className="tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h4>{project.title}</h4>
                    </div>
                    <div>
                      <p>{project.text}</p>
                      <div className="kk-links">
                        {project.caseStudy && (
                          <a href={`/projects/${project.caseStudy}/`} className="kk-link">
                            Read the case study
                          </a>
                        )}
                        {project.links.map((link) => (
                          <ExtLink href={link.href} key={link.label}>
                            {link.label}
                          </ExtLink>
                        ))}
                        {project.privateNote && (
                          <span className="kk-note">{project.privateNote}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-lg-7">
                  <ProjectPanel project={project} />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="kk-more">
          {moreProjects.map((project) => (
            <ExtLink href={project.href} className="kk-more-item" key={project.title}>
              <strong>{project.title}</strong>
              <span>{project.text}</span>
            </ExtLink>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
