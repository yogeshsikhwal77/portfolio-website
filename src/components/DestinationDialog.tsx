import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent, ReactNode } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  Code2,
  Copy,
  FlaskConical,
  GitFork,
  Layers,
  Lightbulb,
  Link,
  Mail,
  MapPin,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { milestones, profile, routes } from '../data/portfolio'
import type { Destination } from '../data/portfolio'
import { areas, flows, interests, pages } from '../data/exploration'
import { projects } from '../data/projects'
import portrait from '../Photo/profile.jpg'
import './destinations.css'

const topics = [Lightbulb, Code2, FlaskConical, BookOpen]
const stages = [Search, Layers, FlaskConical, ShieldCheck]
const asset = (file: string) => import.meta.env.BASE_URL + 'gym/' + file + '.webp'

function Paper({ children, page }: { children: ReactNode; page: number }) {
  return (
    <div className="notebook paper" aria-live="polite">
      <div className="page" key={page}>
        {children}
      </div>
    </div>
  )
}

function About() {
  const [index, select] = useState(0)
  return (
    <div className="about-view">
      <div className="identity">
        <h3>
          Hey, I’m
          <br /> Yogesh!
        </h3>
        <p>Student at IIT Jodhpur</p>
        <figure>
          <img src={portrait} alt="Yogesh Sikhwal" />
          <figcaption>
            <MapPin size={16} />
            {profile.location}
          </figcaption>
        </figure>
      </div>
      <Paper page={index}>
        <h2 id="room-heading">About Me</h2>
        <p>{pages[index][1]}</p>
        <p>{pages[index][2]}</p>
        <div className="page-tabs">
          {pages.map(([title], i) => {
            const Icon = topics[i]
            return (
              <button key={title} aria-pressed={index === i} onClick={() => select(i)}>
                <Icon />
                {title}
              </button>
            )
          })}
        </div>
      </Paper>
    </div>
  )
}

const steps = [
  'IIT Jodhpur',
  'First programs',
  'Python & C++',
  'Machine learning',
  'Full-stack',
  'GenAI',
  'FireLM',
  'AI agents',
  'Fintech',
  'Open source',
]
function Journey() {
  const [index, select] = useState(0)
  const reduced = useReducedMotion()
  return (
    <div className="journey-view">
      <h2 id="room-heading">My Journey</h2>
      <div className="ascent">
        <motion.div
          className="trail"
          animate={{ x: reduced ? 0 : (4 - index) * 6, y: reduced ? 0 : (index - 4) * 4 }}
          transition={{ type: 'spring', stiffness: 115, damping: 21 }}
        >
          {steps.map((name, i) => (
            <button
              key={name}
              onClick={() => select(i)}
              aria-pressed={index === i}
              style={{ left: 7 + i * 9.3 + '%', bottom: 7 + i * 8.8 + '%', animationDelay: i * 45 + 'ms' }}
            >
              <img src={asset('coral-hold')} alt="" />
              <span>{name}</span>
            </button>
          ))}
        </motion.div>
      </div>
      <Paper page={index}>
        <h3>{milestones[index][0]}</h3>
        <p>{milestones[index][1]}</p>
        <div className="pager">
          <button disabled={!index} onClick={() => select(index - 1)}>
            <ArrowLeft size={15} /> Previous
          </button>
          <span aria-live="polite">
            {index + 1} / {steps.length}
          </span>
          <button disabled={index === steps.length - 1} onClick={() => select(index + 1)}>
            Next <ArrowRight size={15} />
          </button>
        </div>
      </Paper>
    </div>
  )
}

function Learning() {
  const [index, select] = useState(0)
  const [, title, detail, tags] = areas[index]
  return (
    <div className="map-view paper">
      <div>
        <h2 id="room-heading">What I’m Learning</h2>
        <div className="branches">
          <strong>Curiosity</strong>
          {areas.map(([name], i) => {
            const angle = (i * Math.PI) / 3 - Math.PI / 3
            const color = routes[i % 4]
            return (
              <button
                key={name}
                aria-pressed={index === i}
                onClick={() => select(i)}
                style={
                  {
                    left: 50 + Math.cos(angle) * 33 + '%',
                    top: 50 + Math.sin(angle) * 39 + '%',
                    '--ink': color.ink,
                    '--angle': angle + 'rad',
                  } as CSSProperties
                }
              >
                <img src={asset(color.color + '-hold')} alt="" />
                <span>{name}</span>
              </button>
            )
          })}
        </div>
      </div>
      <Paper page={index}>
        <h3>{title}</h3>
        <p>{detail}</p>
        <ul className="tags">
          {tags.map((tag, i) => (
            <li key={tag} style={{ animationDelay: i * 45 + 'ms' }}>
              {tag}
            </li>
          ))}
        </ul>
      </Paper>
    </div>
  )
}

function Workshop() {
  const [index, select] = useState(0)
  const item = projects[index]
  return (
    <div className="workshop">
      <h2 id="room-heading">Things I’ve Built</h2>
      <div className="shelf">
        {projects.map((project, i) => (
          <button key={project.id} aria-pressed={i === index} onClick={() => select(i)}>
            <Layers size={18} />
            {project.title}
          </button>
        ))}
      </div>
      <article className="board paper" aria-live="polite" key={item.id}>
        <h3>{item.title}</h3>
        {item.status && <strong>{item.status}</strong>}
        <p>{item.description}</p>
        <ol className="diagram">
          {flows[index].map((stage, i) => {
            const Icon = stages[i]
            return (
              <li key={stage} style={{ animationDelay: i * 100 + 'ms' }}>
                <Icon />
                {stage}
              </li>
            )
          })}
        </ol>
        <details>
          <summary>Explore architecture</summary>
          <p>{item.architecture}</p>
          <small>{item.tech.join(' · ')}</small>
        </details>
        <a href={item.githubLink} aria-label={item.title + ' on GitHub'}>
          <GitFork size={17} /> GitHub
        </a>
      </article>
    </div>
  )
}

function Outside() {
  const [index, select] = useState(0)
  return (
    <div className="outside-view">
      <h2 id="room-heading">Outside Tech</h2>
      <div className="collection">
        {interests.map(([name], i) => (
          <button key={name} aria-pressed={index === i} onClick={() => select(i)}>
            <img src={asset('object-' + i)} alt="" />
            <span>{name}</span>
          </button>
        ))}
      </div>
      <article key={index} className="fold paper" aria-live="polite">
        <h3>{interests[index][0]}</h3>
        <p>{interests[index][1]}</p>
      </article>
    </div>
  )
}

function Contact() {
  const [status, report] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(profile.email)
      report('Email copied')
    } catch {
      report('Select the email address above to copy it manually.')
    }
  }
  function draft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const body = String(data.get('message')) + '\n\n' + data.get('name') + '\n' + data.get('email')
    location.href =
      'mailto:' + profile.email + '?subject=Portfolio%20message&body=' + encodeURIComponent(body)
  }
  return (
    <div className="contact-view">
      <article className="postcard paper">
        <h2 id="room-heading">Let’s talk!</h2>
        <p>Open to interesting ideas, open-source projects, and collaborations.</p>
        <div className="social">
          <a href={'mailto:' + profile.email}>
            <Mail /> Email
          </a>
          <a href={profile.github}>
            <GitFork /> GitHub
          </a>
          <a href={profile.linkedin}>
            <Link /> LinkedIn
          </a>
        </div>
        <p>{profile.email}</p>
        <button onClick={copy}>{status === 'Email copied' ? <Check /> : <Copy />} Copy email</button>
        <small role="status">{status}</small>
        <i className="envelope" aria-hidden="true" />
      </article>
      <form className="paper" onSubmit={draft}>
        <h3>Send a message</h3>
        <label>
          Name
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
        <label>
          Message
          <textarea name="message" rows={3} maxLength={1200} required />
        </label>
        <button>
          <Send size={17} /> Open email draft
        </button>
        <small>Review and send in your email app.</small>
      </form>
    </div>
  )
}

const views = {
  about: About,
  journey: Journey,
  learning: Learning,
  projects: Workshop,
  outside: Outside,
  contact: Contact,
}
const links = [{ id: 'about', title: 'About Me' }, ...routes, { id: 'contact', title: 'Contact' }] as const

export default function DestinationDialog({
  destination,
  onClose,
  onNavigate,
}: {
  destination: Destination
  onClose: () => void
  onNavigate: (id: Destination) => void
}) {
  const ref = useRef<HTMLDialogElement>(null)
  const View = views[destination]
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  useEffect(() => {
    ref.current?.scrollTo(0, 0)
  }, [destination])
  return (
    <dialog
      className={'room room-' + destination}
      ref={ref}
      aria-labelledby="room-heading"
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
    >
      <header>
        <button onClick={onClose}>
          <ArrowLeft size={17} /> Back to Wall
        </button>
        <nav aria-label="Destinations">
          {links.map((link) => (
            <button
              key={link.id}
              aria-current={link.id === destination ? 'page' : undefined}
              onClick={() => onNavigate(link.id)}
            >
              {link.title}
            </button>
          ))}
        </nav>
      </header>
      <div className="room-content" key={destination}>
        <View />
      </div>
    </dialog>
  )
}
