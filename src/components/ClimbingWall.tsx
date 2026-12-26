import { ArrowRight, ArrowUpRight, Moon, Sun } from 'lucide-react'
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { lazy, Suspense, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { routes } from '../data/portfolio'
import type { Destination, Route } from '../data/portfolio'
import DestinationDialog from './DestinationDialog'

const loadChalk = () => import('./ChalkBurst').catch(() => ({ default: () => null }))
const ChalkBurst = lazy(loadChalk)
const asset = (file: string) => import.meta.env.BASE_URL + 'gym/' + file
const routeLeft = (x: number) => (x - 350) / 6.5

const chalkSpecks = [
  [-41, -18],
  [-24, -38],
  [-10, 35],
  [8, -47],
  [33, -33],
  [45, 1],
  [32, 33],
  [-39, 20],
] as const

interface HoldProps {
  route: Route
  moving: boolean
  disabled: boolean
  onSelect: (route: Route, control: HTMLButtonElement) => void
  onPreview: (id: Route['id'] | null) => void
}

function Hold({ route, moving, disabled, onSelect, onPreview }: HoldProps) {
  const tilt = useSpring(0, { stiffness: 245, damping: 18 })
  const prepared = useRef(false)
  const reduced = useReducedMotion()

  function preview() {
    if (disabled) return
    onPreview(route.id)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && !prepared.current) {
      prepared.current = true
      void loadChalk()
    }
  }

  return (
    <div
      className={`hold-position hold-position--${route.id}`}
      style={
        { left: `${routeLeft(route.x)}%`, top: `${route.y / 10}%`, '--route': route.ink } as CSSProperties
      }
    >
      {moving && !reduced && (
        <span className="chalk-pop" aria-hidden="true">
          {chalkSpecks.map(([x, y]) => (
            <i key={x} style={{ '--dx': `${x}px`, '--dy': `${y}px` } as CSSProperties} />
          ))}
          <Suspense fallback={null}>
            <ChalkBurst />
          </Suspense>
        </span>
      )}
      <button
        type="button"
        className="hold"
        aria-label={route.title}
        aria-haspopup="dialog"
        aria-describedby={`preview-${route.id}`}
        aria-disabled={disabled}
        onPointerEnter={preview}
        onPointerMove={(event) => {
          if (reduced || disabled) return
          const box = event.currentTarget.getBoundingClientRect()
          tilt.set(((event.clientX - box.left - box.width / 2) * 18) / box.width)
        }}
        onPointerLeave={() => {
          tilt.set(0)
          onPreview(null)
        }}
        onFocus={preview}
        onBlur={() => onPreview(null)}
        onClick={(event) => {
          if (disabled) return
          tilt.set(0)
          onSelect(route, event.currentTarget)
        }}
      >
        <motion.div style={{ rotateY: tilt }}>
          <img
            className="hold__rock"
            src={asset(`${route.color}-hold.webp`)}
            alt=""
            draggable={false}
            style={{ '--angle': `${route.tilt}deg` } as CSSProperties}
          />
        </motion.div>
        <span className="hold__rays" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="hold__label" aria-hidden="true">
          {route.label.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </span>
        <span className="hold__preview" id={`preview-${route.id}`}>
          {route.preview}
        </span>
      </button>
    </div>
  )
}

export default function ClimbingWall() {
  const [night, setNight] = useState(false)
  const [visited, setVisited] = useState(new Set<Destination>())
  function show(id: Destination) {
    setVisited((previous) => new Set(previous).add(id))
    setDestination(id)
  }
  const [destination, setDestination] = useState<Destination | null>(null)
  const [preview, setPreview] = useState<Route['id'] | null>(null)
  const [travel, setTravel] = useState<Route['id'] | null>(null)
  const [returning, setReturning] = useState(false)
  const stage = useRef<HTMLElement>(null)
  const routeLayer = useRef<HTMLDivElement>(null)
  const pathRefs = useRef<Partial<Record<Route['id'], SVGPathElement>>>({})
  const trigger = useRef<HTMLButtonElement | null>(null)
  const busy = useRef(false)
  const reduced = useReducedMotion()

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const scale = useMotionValue(1)
  const progress = useMotionValue(0)
  const traceOffset = useTransform(progress, [0, 1], [-1, 0])
  const pointerX = useSpring(0, { stiffness: 95, damping: 24 })
  const pointerY = useSpring(0, { stiffness: 95, damping: 24 })
  const pitch = useTransform(pointerY, [-7, 7], [0.6, -0.6])
  const yaw = useTransform(pointerX, [-9, 9], [-0.7, 0.7])
  const lightX = useTransform(pointerX, [-9, 9], ['39%', '69%'])
  const lightY = useTransform(pointerY, [-7, 7], ['21%', '68%'])
  const lighting = useTransform(
    () => `radial-gradient(ellipse at ${lightX.get()} ${lightY.get()}, #ffe1b83b, transparent 55%)`,
  )

  function moveCamera(event: PointerEvent<HTMLElement>) {
    if (busy.current || reduced || (event.pointerType === 'touch' && event.buttons === 0)) return
    const rect = event.currentTarget.getBoundingClientRect()
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 18)
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 14)
  }

  function resetPointer() {
    pointerX.set(0)
    pointerY.set(0)
  }

  function openPanel(id: Destination, control: HTMLButtonElement) {
    if (busy.current) return
    busy.current = true
    trigger.current = control
    setPreview(null)
    show(id)
    resetPointer()
  }

  async function climb(route: Route, control: HTMLButtonElement) {
    const path = pathRefs.current[route.id]
    const wall = stage.current
    const layer = routeLayer.current
    if (busy.current) return
    if (!path || !wall || !layer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      openPanel(route.id, control)
      return
    }

    busy.current = true
    trigger.current = control
    setTravel(route.id)
    setPreview(null)
    resetPointer()
    const length = path.getTotalLength()
    const width = wall.clientWidth
    const height = wall.clientHeight

    await animate(0, 1, {
      duration: 1.12,
      ease: [0.4, 0, 0.3, 1],
      onUpdate: (position) => {
        const p = path.getPointAtLength(length * (1 - position))
        const zoom = 1 + Math.sin(position * 1.4) * 0.37
        const focusX = layer.offsetLeft + (routeLeft(p.x) * layer.clientWidth) / 100
        const focusY = layer.offsetTop + (p.y * layer.clientHeight) / 1000
        const limitX = (zoom - 1) * width * 0.49
        const limitY = (zoom - 1) * height * 0.49
        const targetX = (width * 0.52 - focusX) * zoom
        const targetY = (height * 0.42 - focusY) * zoom
        x.set(Math.min(limitX, Math.max(-limitX, targetX)))
        y.set(Math.min(limitY, Math.max(-limitY, targetY)))
        scale.set(zoom)
        progress.set(position)
      },
    })
    show(route.id)
    setTravel(null)
  }

  async function returnToWall() {
    setDestination(null)
    setReturning(true)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && scale.get() !== 1) {
      const options = {
        type: 'spring' as const,
        stiffness: 375,
        damping: 38,
        restDelta: 0.02,
        restSpeed: 0.1,
      }
      await Promise.all([animate(x, 0, options), animate(y, 0, options), animate(scale, 1, options)])
    }
    x.set(0)
    y.set(0)
    scale.set(1)
    progress.set(0)
    busy.current = false
    setReturning(false)
    trigger.current?.focus({ preventScroll: true })
    trigger.current = null
  }

  const disabled = !!destination || !!travel || returning

  return (
    <section
      ref={stage}
      data-night={night}
      className={`gym${travel ? ' gym--climbing' : ''}`}
      aria-labelledby="home-title"
      onPointerMove={moveCamera}
      onPointerLeave={resetPointer}
      onPointerUp={resetPointer}
      onPointerCancel={resetPointer}
    >
      <motion.div
        className="gym-camera"
        style={{ x, y, scale, rotateX: pitch, rotateY: yaw, transformPerspective: 1600 }}
      >
        <div className="gym-scene">
          <motion.div className="gym-plate" style={{ x: pointerX, y: pointerY }} aria-hidden="true">
            <picture>
              <source media="(max-width: 620px)" srcSet={asset('lavender-gym-mobile.webp')} />
              <img src={asset('lavender-gym.webp')} alt="" fetchPriority="high" draggable={false} />
            </picture>
            {night && <img className="night-plate" src={asset('night.webp')} alt="" />}
          </motion.div>
          <motion.div className="gym-light" style={{ background: lighting }} aria-hidden="true" />

          <header className="gym-contact">
            <button
              type="button"
              onClick={(event) => openPanel('contact', event.currentTarget)}
              aria-haspopup="dialog"
              aria-disabled={disabled}
            >
              Contact <ArrowRight size={22} aria-hidden="true" />
            </button>
            <button
              className="theme-switch"
              type="button"
              aria-label="Night mode"
              aria-pressed={night}
              onClick={() => setNight(!night)}
            >
              <Sun size={18} />
              <Moon size={18} />
            </button>
          </header>
          <span className="visited">
            {routes.filter((route) => visited.has(route.id)).length} of 4 explored
          </span>
          <div className="gym-intro">
            <h1 id="home-title">
              Yogesh
              <br />
              <span>Sikhwal</span>
              <i className="intro-rays" aria-hidden="true">
                <b />
                <b />
                <b />
              </i>
              <i className="intro-underline" aria-hidden="true" />
            </h1>
            <p className="intro-education">Student at IIT Jodhpur.</p>
            <p className="intro-description">Curious about technology, ideas, and how things work.</p>
            <button
              type="button"
              className="about-link"
              onClick={(event) => openPanel('about', event.currentTarget)}
              aria-haspopup="dialog"
              aria-disabled={disabled}
            >
              About me <ArrowUpRight size={15} aria-hidden="true" />
            </button>
          </div>

          <div ref={routeLayer} className="gym-routes">
            <svg
              viewBox="350 0 650 1000"
              preserveAspectRatio="none"
              className="gym-routes__paths"
              aria-hidden="true"
            >
              {routes.map((route) => (
                <g key={route.id}>
                  <path
                    ref={(element) => {
                      if (element) pathRefs.current[route.id] = element
                    }}
                    d={route.path}
                    stroke={route.ink}
                    className={`route-dashes${preview === route.id || travel === route.id ? ' route-dashes--active' : ''}`}
                  />
                  {travel === route.id && (
                    <motion.path
                      className="route-trace"
                      d={route.path}
                      stroke={route.ink}
                      pathLength={1}
                      style={{ strokeDashoffset: traceOffset }}
                    />
                  )}
                </g>
              ))}
            </svg>
            {routes.flatMap((route) =>
              route.grips.map(([gripX, gripY, angle]) => (
                <img
                  className={travel === route.id ? 'gym-grip lit' : 'gym-grip'}
                  key={`${route.color}-${gripY}`}
                  src={asset(`${route.color}-grip.webp`)}
                  alt=""
                  draggable={false}
                  style={{
                    animationDelay: `${(930 - gripY) * 1.32}ms`,
                    left: `${routeLeft(gripX)}%`,
                    top: `${gripY / 10}%`,
                    rotate: `${angle}deg`,
                  }}
                />
              )),
            )}
            <img
              className="gym-grip gym-grip--extra"
              src={asset('yellow-grip.webp')}
              alt=""
              style={{ left: '42%', top: '12%', rotate: '-25deg' }}
            />
            <img
              className="gym-grip gym-grip--extra"
              src={asset('teal-grip.webp')}
              alt=""
              style={{ left: '89%', top: '20%', rotate: '-34deg' }}
            />
            <img
              className="gym-grip gym-grip--extra"
              src={asset('teal-grip.webp')}
              alt=""
              style={{ left: '32%', top: '45%' }}
            />
            <img
              className="gym-grip gym-grip--extra"
              src={asset('yellow-grip.webp')}
              alt=""
              style={{ left: '21%', top: '71%', rotate: '23deg' }}
            />
            <img
              className="gym-grip gym-grip--extra"
              src={asset('teal-grip.webp')}
              alt=""
              style={{ left: '72%', top: '69%', rotate: '-25deg' }}
            />
            <nav aria-label="Climbing routes">
              {routes.map((route) => (
                <Hold
                  key={route.id}
                  route={route}
                  moving={travel === route.id}
                  disabled={disabled}
                  onSelect={(selected, control) => {
                    void climb(selected, control)
                  }}
                  onPreview={setPreview}
                />
              ))}
            </nav>
          </div>
        </div>
      </motion.div>
      <span role="status" className="sr-only">
        {travel ? `Climbing to ${routes.find((route) => route.id === travel)?.title}` : ''}
      </span>
      {destination && (
        <DestinationDialog
          destination={destination}
          onNavigate={show}
          onClose={() => {
            void returnToWall()
          }}
        />
      )}
    </section>
  )
}
