import { ArrowLeft, ArrowUpRight, BrainCircuit, ChartNoAxesCombined, ChevronDown, Clapperboard, Code2, Compass, Gamepad2, GitFork, Lightbulb, Link, Mail, MapPin, PackageOpen, Shapes } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import portrait from '../Photo/profile.jpg'
import { interests, learning, milestones, profile, routes } from '../data/portfolio'
import type { Destination } from '../data/portfolio'
import { projects } from '../data/projects'

const learningIcons = [BrainCircuit, Code2, ChartNoAxesCombined, GitFork]
const interestIcons = [Lightbulb, ChartNoAxesCombined, PackageOpen, Gamepad2, Clapperboard, Compass]

function About() {
  return (
    <div className="about-destination">
      <figure className="profile-print">
        <img src={portrait} alt="Portrait of Yogesh Sikhwal" width={320} height={380} />
        <figcaption><MapPin size={16} aria-hidden="true" /> {profile.location}</figcaption>
      </figure>
      <div className="about-story">
        <h3>Hi, I’m Yogesh.</h3>
        <p>I’m a B.Tech student at the {profile.institution}. I’m curious about how things work, from a language model’s training loop to the decisions that make a business work.</p>
        <p>I like building practical AI systems, experimenting with ideas, and learning from open-source projects. I’m also an aspiring entrepreneur interested in financial markets, fintech, and the craft of building products.</p>
        <ul className="topic-list" aria-label="Career interests">
          {['AI engineering', 'Machine learning', 'Generative AI', 'Product engineering', 'Entrepreneurship', 'Fintech'].map(item => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </div>
  )
}

function Journey() {
  return (
    <ol className="journey-notes">
      {milestones.map(([title, description], index) => (
        <li key={title}>
          <span className="journey-grip" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <details name="journey-milestones" open={index === 0 ? true : undefined}>
            <summary>{title}<ChevronDown size={18} aria-hidden="true" /></summary>
            <p>{description}</p>
          </details>
        </li>
      ))}
    </ol>
  )
}

function Learning() {
  return (
    <div className="learning-map">
      {learning.map(({ title, detail, topics }, index) => {
        const Icon = learningIcons[index]
        return (
          <details className={`learning-node learning-node--${index}`} key={title}>
            <summary>
              <span className="learning-icon"><Icon size={23} aria-hidden="true" /></span>
              <span><strong>{title}</strong><span className="learning-note">{detail}</span></span>
              <ChevronDown size={18} aria-hidden="true" />
            </summary>
            <ul className="topic-list" aria-label={`${title} topics`}>
              {topics.map(topic => <li key={topic}>{topic}</li>)}
            </ul>
          </details>
        )
      })}
    </div>
  )
}

function Projects() {
  return (
    <div className="project-index">
      {projects.map((project, index) => (
        <article className="project-entry" key={project.id}>
          <span className="project-index-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h3>{project.title} {project.status && <small>{project.status}</small>}</h3>
            <p>{project.description}</p>
            <details>
              <summary>How it works <ChevronDown size={15} aria-hidden="true" /></summary>
              <p>{project.architecture}</p>
              <ul className="topic-list" aria-label={`${project.title} technologies`}>
                {project.tech.map(item => <li key={item}>{item}</li>)}
              </ul>
            </details>
          </div>
          <a className="project-link" href={project.githubLink} aria-label={`${project.title} on GitHub`}>
            <GitFork size={19} aria-hidden="true" /><ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </article>
      ))}
    </div>
  )
}

function Outside() {
  return (
    <div className="scrapbook">
      {interests.map(([title, description], index) => {
        const Icon = interestIcons[index]
        return (
          <details key={title} className={`scrap scrapbook--${index}`}>
            <summary><Icon size={31} strokeWidth={1.7} aria-hidden="true" /><strong>{title}</strong><ChevronDown size={16} aria-hidden="true" /></summary>
            <p>{description}</p>
          </details>
        )
      })}
    </div>
  )
}

function Contact() {
  return (
    <div className="contact-note">
      <p>I’m open to AI and software engineering internships, open-source projects, and collaborations. If you’re working on something interesting, I’d like to hear about it.</p>
      <a href={`mailto:${profile.email}`}><Mail size={23} aria-hidden="true" /> <span><strong>Email me</strong><small>{profile.email}</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>
      <a href={profile.linkedin}><Link size={23} aria-hidden="true" /> <span><strong>LinkedIn</strong><small>Yogesh Sikhwal</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>
      <a href={profile.github}><GitFork size={23} aria-hidden="true" /> <span><strong>GitHub</strong><small>yogeshsikhwal77</small></span><ArrowUpRight size={19} aria-hidden="true" /></a>
    </div>
  )
}

const destinations: Record<Destination, { title: string; content: () => ReactNode; color: string }> = {
  about: { title: 'About Me', content: About, color: '#ae81ca' },
  journey: { title: routes[0].title, content: Journey, color: routes[0].ink },
  learning: { title: routes[1].title, content: Learning, color: routes[1].ink },
  projects: { title: routes[2].title, content: Projects, color: routes[2].ink },
  outside: { title: routes[3].title, content: Outside, color: routes[3].ink },
  contact: { title: 'Let’s Talk', content: Contact, color: '#ae81ca' },
}

export default function DestinationDialog({ destination, onClose }: { destination: Destination; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const { title, content: Content, color } = destinations[destination]

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    element.showModal()
    return () => element.close()
  }, [])

  return (
    <dialog ref={dialog} className={`destination destination--${destination}`}
      style={{ '--accent': color } as CSSProperties} aria-labelledby="destination-title"
      onCancel={event => { event.preventDefault(); onClose() }}>
      <div className="destination-shell">
        <header className="destination-header">
          <button className="back-to-wall" type="button" onClick={onClose}><ArrowLeft size={19} aria-hidden="true" /> Back to Wall</button>
          <Shapes size={26} aria-hidden="true" className="destination-mark" />
        </header>
        <div className="destination-body">
          <h2 id="destination-title">{title}</h2>
          <Content />
        </div>
      </div>
    </dialog>
  )
}
