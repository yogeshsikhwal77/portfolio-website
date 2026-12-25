import { ArrowUp, ArrowUpRight, Code2, GitFork, Mail, MapPin, Mountain } from 'lucide-react'
import type { ReactNode } from 'react'
import portrait from '../Photo/profile.jpg'
import { learning, milestones, profile, routes } from '../data/portfolio'
import type { Route } from '../data/portfolio'
import { PROJECTS } from '../data/projects'

function RouteSection({ route, children }: { route: Route; children: ReactNode }) {
  return (
    <section id={route.id} tabIndex={-1} className="portfolio-section" aria-labelledby={`${route.id}-title`}>
      <div className="section-inner">
        <div className="section-heading">
          <span className="section-route" style={{ color: route.ink }}><span aria-hidden="true" /> Route {route.number}</span>
          <h2 id={`${route.id}-title`}>{route.title}</h2>
        </div>
        {children}
      </div>
    </section>
  )
}

export default function PortfolioSections() {
  return (
    <div className="portfolio-content">
      <RouteSection route={routes[0]}>
        <div className="about-grid">
          <div className="section-copy">
            <p className="section-lead">Hi, I’m Yogesh. I study at IIT Jodhpur and build software to explore what I’m learning.</p>
            <p>I’m drawn to machine learning, generative AI, and full-stack development. I like getting from an idea to something I can use, whether that’s a tool for working with financial PDFs or a pipeline that prepares data for a model.</p>
            <a className="text-link" href="#projects">See what I’ve built <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <figure className="portrait">
            <img src={portrait} alt="Yogesh Sikhwal" loading="lazy" decoding="async" width="400" height="480" />
            <figcaption><MapPin size={14} aria-hidden="true" /> {profile.location}</figcaption>
          </figure>
        </div>
      </RouteSection>

      <RouteSection route={routes[1]}>
        <ol className="timeline">
          {milestones.map(({ period, title, description }) => (
            <li key={title}>
              <span className="timeline-period">{period}</span>
              <div><h3>{title}</h3><p>{description}</p></div>
            </li>
          ))}
        </ol>
      </RouteSection>

      <RouteSection route={routes[2]}>
        <div className="card-grid">
          {learning.map(({ title, detail, tools }) => (
            <article className="field-card" key={title}>
              <h3>{title}</h3>
              <p>{detail}</p>
              <ul className="tag-list" aria-label="Topics">{tools.map(tool => <li key={tool}>{tool}</li>)}</ul>
            </article>
          ))}
        </div>
      </RouteSection>

      <RouteSection route={routes[3]}>
        <div className="card-grid project-grid">
          {PROJECTS.map(project => (
            <article className="field-card project-card" key={project.id}>
              <div className="project-card__icon"><Code2 size={21} aria-hidden="true" /></div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <ul className="tag-list" aria-label="Technologies">{project.tech.map(tech => <li key={tech}>{tech}</li>)}</ul>
              <a className="text-link" href={project.githubLink} aria-label={`${project.title} on GitHub`}>
                <GitFork size={16} aria-hidden="true" /> View repository <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </RouteSection>

      <RouteSection route={routes[4]}>
        <div className="outside-card">
          <Mountain size={44} strokeWidth={1.3} aria-hidden="true" />
          <div className="section-copy">
            <h3>Jodhpur, Rajasthan</h3>
            <p>I study in Jodhpur. For this portfolio, I wanted to bring some of Rajasthan’s sandstone and warm morning light onto the web.</p>
          </div>
        </div>
      </RouteSection>

      <section className="contact-section" id="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="section-inner contact-inner">
          <div>
            <h2 id="contact-title">Let’s connect.</h2>
            <p>I’m interested in AI and machine learning internships, open source, and collaborations.</p>
          </div>
          <div className="contact-actions">
            <a href={`mailto:${profile.email}`}><Mail size={19} aria-hidden="true" /> Email me <ArrowUpRight size={16} aria-hidden="true" /></a>
            <a href={profile.github}><GitFork size={19} aria-hidden="true" /> GitHub <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="section-inner">
          <span>© {new Date().getFullYear()} {profile.name}</span>
          <a href="#top">Back to the wall <ArrowUp size={15} aria-hidden="true" /></a>
        </div>
      </footer>
    </div>
  )
}
