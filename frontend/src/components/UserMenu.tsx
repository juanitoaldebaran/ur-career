import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { useAuth } from '../lib/AuthContext'

interface UserMenuProps {
  /** Render as a static block (used inside the mobile panel) instead of a dropdown. */
  inline?: boolean
}

export default function UserMenu({ inline = false }: UserMenuProps) {
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false)
      }
    }
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  if (!user) {
    return null
  }

  const initial = user.email.charAt(0).toUpperCase()

  if (inline) {
    return (
      <div className="flex flex-col gap-3">
        <Link to="/profile" className="flex min-h-12 min-w-0 items-center gap-3 rounded-2xl px-2 active:bg-brand-soft">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-sm font-semibold text-white">
            {initial}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-base font-medium text-ink">Profile</span>
            <span className="block truncate text-sm text-slate-600">{user.email}</span>
          </span>
        </Link>
        <button onClick={() => void logout()} className="btn btn-ghost min-h-12 w-full">
          Log out
        </button>
      </div>
    )
  }

  return (
    <div ref={menuRef} className="relative">
      <motion.button
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
        onClick={() => setOpen((value) => !value)}
        className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-sm font-medium text-white transition-[background-color,box-shadow] duration-150 hover:ring-2 hover:ring-blue-600/20 ${
          open ? 'bg-brand ring-2 ring-blue-600/20' : 'bg-ink'
        }`}
        aria-haspopup="true"
        aria-expanded={open}
        aria-label="User menu"
      >
        {initial}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.95 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="absolute right-0 mt-2 w-52 rounded-xl border border-slate-200 bg-white py-1 text-left shadow-xl"
          >
            <p className="truncate border-b border-slate-100 px-3 py-2 text-sm text-slate-500">
              {user.email}
            </p>
            <Link
              to="/profile"
              onClick={() => setOpen(false)}
              className="block w-full px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-brand-soft hover:text-brand"
            >
              Profile
            </Link>
            <button
              onClick={() => void logout()}
              className="w-full px-3 py-2 text-left text-sm text-slate-700 transition-colors hover:bg-brand-soft hover:text-brand"
            >
              Log out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
