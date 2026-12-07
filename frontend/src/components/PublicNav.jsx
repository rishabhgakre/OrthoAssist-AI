import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { IconMenu2, IconX, IconBone, IconActivity, IconSparkles, IconArrowRight } from '@tabler/icons-react'
import { useAuth } from '../context/AuthContext'

const links = [
  { to: '/learn/structural', label: 'Structural', icon: IconBone },
  { to: '/learn/functional', label: 'Functional', icon: IconActivity },
  { to: '/learn/cori', label: 'CORI', icon: IconSparkles },
]

export default function PublicNav() {
  const { isAuthenticated } = useAuth()
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  // While the drawer is open: lock page scroll, close on Escape / when widened to desktop
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false) }
    const onResize = () => { if (window.innerWidth >= 768) setOpen(false) }
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [open])

  const linkCls = ({ isActive }) =>
    `text-m px-5 py-2 rounded-lg ${isActive ? 'text-gold-bright' : 'text-[#B9C6BC] hover:text-white'}`

  return (
    <header className="sticky top-0 z-40 border-b  border-ink-line bg-ink">
      <div className="mx-auto flex h-24  items-center justify-between px-5 sm:px-5">
        <Link to="/" className="flex items-center">
          <img src="/brand/logo-lockup.png" alt="OrthoAssist AI" className="h-[55px]  w-auto object-contain md:h-[70px]" draggable={false} />
        </Link>

        <nav className="hidden md:flex items-center gap-1 ">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkCls}>{l.label}</NavLink>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2 ">
          {isAuthenticated ? (
            <Link to="/dashboard" className="rounded-lg bg-gold px-5 py-3 text-m font-semibold text-ink hover:bg-gold-bright">
              Go to Dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="px-3 py-2 text-m text-[#B9C6BC] hover:text-white">Sign in</Link>
              <Link to="/signup" className="rounded-lg bg-gold px-5 py-3 text-m font-semibold text-ink hover:bg-gold-bright">
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          className="md:hidden -mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-[#E6EDE8]"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          aria-expanded={open}
        >
          <IconMenu2 size={22} />
        </button>
      </div>

      {/* Mobile drawer — same pattern as the in-app sidebar drawer */}
      {open && (
        <div className="md:hidden fixed inset-0 z-50 animate-fade-in">
          <div className="absolute inset-0 bg-black/50" onClick={close} />
          <div className="absolute inset-y-0 left-0 w-[260px] shadow-panel">
            <div className="flex h-full flex-col justify-between overflow-y-auto bg-ink px-4 py-5">
              <div>
                <div className="mb-8 flex items-center justify-between px-1">
                  <Link to="/" onClick={close}>
                    <img src="/brand/logo-lockup.png" alt="OrthoAssist AI" className="h-[55px] w-auto select-none object-contain object-left" draggable={false} />
                  </Link>
                  <button onClick={close} className="-mr-1 p-1 text-[#8FA095] hover:text-page" aria-label="Close menu">
                    <IconX size={18} />
                  </button>
                </div>

                <nav className="space-y-1">
                  {links.map(({ to, label, icon: Icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      onClick={close}
                      className={({ isActive }) =>
                        `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-[13px] transition-colors ${
                          isActive
                            ? 'bg-ink-raised font-semibold text-gold-bright'
                            : 'text-[#8FA095] hover:bg-ink-raised/70 hover:text-page'
                        }`
                      }
                    >
                      <Icon size={16} stroke={1.8} />
                      {label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <div className="border-t border-ink-line pt-4">
                {isAuthenticated ? (
                  <Link to="/dashboard" onClick={close} className="flex items-center justify-center gap-2 rounded-lg bg-gold px-4 py-2.5 text-[13px] font-semibold text-ink">
                    Go to Dashboard <IconArrowRight size={14} />
                  </Link>
                ) : (
                  <div className="space-y-2">
                    <Link to="/signup" onClick={close} className="block rounded-lg bg-gold px-4 py-2.5 text-center text-[13px] font-semibold text-ink">
                      Create account
                    </Link>
                    <Link to="/login" onClick={close} className="block rounded-lg border border-ink-line px-4 py-2.5 text-center text-[13px] text-[#8FA095] hover:text-page">
                      Sign in
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}