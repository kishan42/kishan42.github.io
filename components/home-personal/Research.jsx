import React from 'react';
import ExtLink from '@/components/common/ExtLink';
import { links, papers } from '@/data/profile';

function Research() {
  return (
    <section id="research" className="section-padding kk-research">
      <div className="container">
        <div className="sec-head mb-60">
          <h3 className="fw-600 fz-50 text-u">
            Research <span className="fw-200">Papers.</span>
          </h3>
        </div>
        {papers.map((paper) => (
          <article className="kk-paper" key={paper.title}>
            <div className="kk-paper-venue">
              <strong>{paper.venue}</strong>
              <span>{paper.status}</span>
            </div>
            <div>
              <h4>{paper.title}</h4>
              <p className="kk-authors">{paper.authors}</p>
              <p>{paper.summary}</p>
              <div className="kk-links">
                {paper.links.map((link) => (
                  <ExtLink href={link.href} key={link.label}>
                    {link.label}
                  </ExtLink>
                ))}
              </div>
            </div>
          </article>
        ))}
        <article className="kk-paper">
          <div className="kk-paper-venue">
            <strong>FIRE 2026</strong>
            <span>Community service</span>
          </div>
          <div>
            <h4>Organizing Committee member</h4>
            <p>
              Forum for Information Retrieval Evaluation, 17–20 December 2026,
              Indian Statistical Institute, Kolkata.
            </p>
            <div className="kk-links">
              <ExtLink href={links.fire2026}>Committee page</ExtLink>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

export default Research;
