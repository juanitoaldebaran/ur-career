import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react'
import { useAuth } from '../lib/AuthContext'
import Logo from './Logo'
import UserMenu from './UserMenu'
import { Icon, type IconName } from './icons'

const NAV_ITEMS: { label: string; to: string; icon: IconName }[] = [
  { label: 'Consultation', to: '/consultation', icon: 'chat' },
  { label: 'CV Builder', to: '/cv-builder', icon: 'file' },
  { label: 'CV Review', to: '/cv-review', icon: 'upload' },
  { label: 'Roadmap', to: '/roadmap', icon: 'map' },
  { label: 'Practice', to: '/practice', icon: 'code' },
]

function Divider() {
  return <span aria-hidden="true" className="mx-1.5 hidden h-5 w-px shrink-0 bg-line md:block" />
}

const EASE = [0.22, 1, 0.36, 1] as const

function isActivePath(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`)
}

export default function Navbar() {
  const { user } = useAuth()
  const { pathname } = useLocation()
  const reduce = useReducedMotion()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [hidden, setHidden] = useState(false)

  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28 })

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0
    setHidden(latest > previous && latest > 140 && !mobileOpen)
  })

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    const desktop = window.matchMedia('(min-width: 768px)')
    const onChange = () => {
      if (desktop.matches) setMobileOpen(false)
    }
    desktop.addEventListener('change', onChange)
    return () => desktop.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  return (
    <>
      <motion.div
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-30 h-0.5 origin-left bg-brand"
      />

      {/* Centred on the content area: --sidebar-w is set by pages that have a sidebar
          (0 elsewhere). The header is a container, so labels drop out when space is tight. */}
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden ? -100 : 0, opacity: 1 }}
        transition={{ duration: reduce ? 0 : 0.5, ease: EASE }}
        className="@container pointer-events-none fixed inset-x-0 top-4 z-20 flex justify-center pl-[calc(var(--sidebar-w,0px)_+_1rem)] pr-4 transition-[padding-left] duration-200 ease-out motion-reduce:transition-none"
      >
        <div className={`pointer-events-auto flex w-full max-w-full items-center justify-between gap-1 rounded-full border border-line/80 p-1.5 backdrop-blur-md md:w-auto md:justify-start md:bg-transparent ${
            mobileOpen ? 'bg-white' : 'bg-transparent'
          }`}>
          <div className="flex items-center pl-2.5 pr-1">
            <Logo className="max-md:min-h-11" labelClassName="md:hidden md:@[30rem]:inline" />
          </div>

          <Divider />

          <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active = isActivePath(pathname, item.to)
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  aria-label={item.label}
                  title={item.label}
                  className={`relative isolate flex h-9 items-center gap-2 rounded-full px-2.5 text-sm font-medium transition-colors duration-150 @[54rem]:px-3.5 ${
                    active ? 'text-white' : 'text-slate-600 hover:bg-ink/5 hover:text-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-0 -z-10 rounded-full bg-brand"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <Icon name={item.icon} className="h-4 w-4 shrink-0" />
                  <span className="hidden @[54rem]:inline">{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <Divider />

          <div className="hidden md:flex md:items-center">
            {user ? (
              <UserMenu />
            ) : (
              <Link to="/login" className="btn btn-primary !h-9 !rounded-full !px-4 !py-0">
                Sign in
              </Link>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => setMobileOpen((value) => !value)}
            className="flex h-11 w-11 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-ink/5 md:hidden"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <motion.path
                initial={false}
                animate={mobileOpen ? { d: 'M6 6l12 12' } : { d: 'M4 8h16' }}
                transition={{ duration: 0.25 }}
              />
              <motion.path
                initial={false}
                animate={mobileOpen ? { d: 'M18 6L6 18' } : { d: 'M4 16h16' }}
                transition={{ duration: 0.25 }}
              />
            </svg>
          </motion.button>
        </div>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-10 bg-ink/40 md:hidden"
            />
            <motion.div
              key="panel"
              id="mobile-menu"
              initial={{ opacity: 0, y: reduce ? 0 : -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -8 }}
              transition={{ duration: reduce ? 0 : 0.2, ease: EASE }}
              // Any choice closes the menu, including the page you are already on.
              onClick={(event) => {
                if ((event.target as HTMLElement).closest('a, button')) setMobileOpen(false)
              }}
              className="fixed inset-x-4 top-[5.25rem] z-10 max-h-[calc(100svh-6.25rem)] overflow-y-auto rounded-3xl border border-line bg-white p-2 md:hidden"
            >
              <nav aria-label="Primary">
                <ul className="flex flex-col gap-0.5">
                  {NAV_ITEMS.map((item) => {
                    const active = isActivePath(pathname, item.to)
                    return (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          className={`flex min-h-13 items-center gap-3.5 rounded-2xl px-4 text-base font-medium transition-colors ${
                            active ? 'bg-brand text-white' : 'text-ink hover:bg-brand-soft active:bg-brand-soft'
                          }`}
                        >
                          <Icon name={item.icon} className={`h-5 w-5 shrink-0 ${active ? 'text-white' : 'text-brand'}`} />
                          {item.label}
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </nav>

              <div className="mt-2 border-t border-line px-2 pb-2 pt-3">
                {user ? (
                  <UserMenu inline />
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/register" className="btn btn-ghost min-h-12 !px-3">
                      Create account
                    </Link>
                    <Link to="/login" className="btn btn-primary min-h-12">
                      Sign in
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
