import { ArrowDown, ArrowUpRight, MapPin, Mountain } from 'lucide-react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useState } from 'react'
import type { PointerEvent } from 'react'
import { profile, routes } from '../data/portfolio'
import type { Route } from '../data/portfolio'

const asset = (file: string) => import.meta.env.BASE_URL + 'climbing/' + file

function RouteHold({ route, onEnter, onLeave }: { route: Route; onEnter: () => void; onLeave: () => void }) {
  return (
    <a
      className="route-hold"
      href={`#${route.id}`}
      style={{ left: `${route.x}%`, top: `${route.y}%` }}
      onPointerEnter={onEnter}
      onPointerLeave={onLeave}
      onFocus={onEnter}
      onBlur={onLeave}
    >
      <img
        className="route-hold__rock"
        src={asset(`${route.color}-hold.webp`)}
        alt=""
        draggable="false"
        style={{ rotate: `${route.tilt}deg` }}
      />
      <span className="route-hold__label" style={{ borderColor: route.ink }}>
        <span className="route-hold__number" aria-hidden="true" style={{ color: route.ink }}>{route.number}</span>
        {route.title}
        <ArrowUpRight aria-hidden="true" size={14} strokeWidth={2} />
      </span>
    </a>
  )
}

export default function ClimbingWall() {
  const [hoveredRoute, setHoveredRoute] = useState<Route['id'] | null>(null)
  const reduced = useReducedMotion()
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 100, damping: 26 })
  const springY = useSpring(mouseY, { stiffness: 100, damping: 26 })
  const wallX = useTransform(springX, [-1, 1], [8, -8])
  const wallY = useTransform(springY, [-1, 1], [6, -6])
  const routeX = useTransform(springX, [-1, 1], [-3, 3])
  const routeY = useTransform(springY, [-1, 1], [-2, 2])

  function moveLight(event: PointerEvent<HTMLElement>) {
    if (reduced || event.pointerType !== 'mouse') return
    const rect = event.currentTarget.getBoundingClientRect()
    mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1)
    mouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1)
  }

  function resetLight() {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section className="wall" id="top" aria-labelledby="home-title" onPointerMove={moveLight} onPointerLeave={resetLight}>
      <motion.div className="wall__surface" aria-hidden="true" style={reduced ? undefined : { x: wallX, y: wallY }}>
        <picture>
          <source media="(max-width: 650px)" srcSet={asset('sandstone-mobile.webp')} />
          <img src={asset('sandstone-wall.webp')} alt="" fetchPriority="high" draggable="false" />
        </picture>
      </motion.div>
      <header className="wall-header">
        <a className="wall-brand" href="#top" aria-label="Yogesh Sikhwal, home">
          <span className="wall-brand__mark"><Mountain size={20} strokeWidth={1.8} aria-hidden="true" /></span>
          <span>Yogesh Sikhwal</span>
        </a>
        <a className="contact-link" href="#contact">Contact <ArrowUpRight size={17} aria-hidden="true" /></a>
      </header>

      <div className="wall__intro">
        <div className="wall__location"><MapPin size={15} aria-hidden="true" /> {profile.location}</div>
        <h1 id="home-title">Yogesh <em>Sikhwal</em></h1>
        <span className="wall__underline" aria-hidden="true" />
        <p className="wall__education">{profile.education}</p>
        <p className="wall__description">Curious about how things work and what I can build with them.</p>
      </div>

      <motion.nav
        className="wall-routes"
        aria-label="Portfolio climbing routes"
        style={reduced ? undefined : { x: routeX, y: routeY }}
      >
        <p className="wall-routes__caption"><span aria-hidden="true" /> Pick a hold to explore</p>
        <svg className="wall-routes__lines" viewBox="0 0 1000 600" preserveAspectRatio="none" aria-hidden="true">
          {routes.map((route) => (
            <path key={route.id} d={route.path} stroke={route.ink}
              className={hoveredRoute === route.id ? 'route-line route-line--active' : 'route-line'} />
          ))}
        </svg>
        {routes.flatMap((route) => route.grips.map(([x, y, rotate], index) => (
          <img key={`${route.id}-${index}`} className="wall-routes__grip" src={asset(`${route.color}-grip.webp`)}
            style={{ left: `${x}%`, top: `${y}%`, rotate: `${rotate}deg` }} alt="" draggable="false" />
        )))}
        {routes.map((route) => (
          <RouteHold key={route.id} route={route} onEnter={() => setHoveredRoute(route.id)} onLeave={() => setHoveredRoute(null)} />
        ))}
      </motion.nav>

      <div className="wall-footer">
        <a href="#about"><ArrowDown size={15} aria-hidden="true" /> Start exploring</a>
        <span className="wall-footer__routes">01 – 05 <span aria-hidden="true" /> Routes</span>
      </div>
    </section>
  )
}
