import { notFound } from 'next/navigation';
import siteIcons from '@/common/siteIcons';
import ExtLink from '@/components/common/ExtLink';
import Footer from '@/components/common/Footer';
import Navbar from '@/components/common/Navbar';
import { caseStudies } from '@/data/caseStudies';

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }) {
  const study = caseStudies.find((item) => item.slug === params.slug);
  if (!study) return {};
  return {
    title: `${study.title} | Kishan Kachhadiya`,
    description: study.summary,
    icons: siteIcons,
  };
}

function ResultTable({ table }) {
  return (
    <div className="kk-table" tabIndex={0} role="region" aria-label={table.caption}>
      <table>
        <caption>{table.caption}</caption>
        <thead>
          <tr>
            {table.head.map((cell) => (
              <th scope="col" key={cell}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map(([name, ...cells], index) => (
            <tr key={name} className={index === table.highlight ? 'kk-best' : undefined}>
              <th scope="row">{name}</th>
              {cells.map((cell, i) => (
                <td key={table.head[i + 1]}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ProjectPage({ params }) {
  const index = caseStudies.findIndex((item) => item.slug === params.slug);
  if (index < 0) notFound();
  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];

  return (
    <>
      <Navbar home="/" />
      <main className="main-bg kk-study">
        <div className="container">
          <a href="/#portfolio" className="kk-link">All projects</a>
          <h1>{study.title}</h1>
          <p className="kk-study-summary">{study.summary}</p>

          <dl className="kk-stats kk-study-stats">
            {study.stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>

          <div className="kk-study-body">
            <aside>
              <dl className="kk-facts">
                {study.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {study.links.length > 0 && (
                <div className="kk-links">
                  {study.links.map((link) => (
                    <ExtLink href={link.href} key={link.label}>{link.label}</ExtLink>
                  ))}
                </div>
              )}
              {study.note && <p className="kk-note">{study.note}</p>}
            </aside>

            <div>
              {study.sections.map((section) => (
                <section key={section.title}>
                  <h2>{section.title}</h2>
                  {section.body?.map((text) => <p key={text}>{text}</p>)}
                  {section.steps && (
                    <ol className="kk-steps">
                      {section.steps.map((step) => <li key={step}>{step}</li>)}
                    </ol>
                  )}
                  {section.bullets && (
                    <ul className="kk-bullets">
                      {section.bullets.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  )}
                  {section.after && <p>{section.after}</p>}
                  {section.table && <ResultTable table={section.table} />}
                </section>
              ))}
            </div>
          </div>

          <a href={`/projects/${next.slug}/`} className="kk-next">
            <span>Next project</span>
            <strong>{next.title}</strong>
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
