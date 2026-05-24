import { useState } from 'react'
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { roleLabel } from '../utils/roles'

export function AppShell() {
  const navigate = useNavigate()
  const { session, logout } = useAppStore()
  const [menuOpen, setMenuOpen] = useState(false)

  const navigationItems =
    session?.role === 'admin'
      ? [
          { to: '/admin', label: 'Dashboard' },
          { to: '/admin/usuarios', label: 'Usuarios' },
          { to: '/admin/ordenes', label: 'Órdenes' },
          { to: '/catalogo', label: 'Catálogo' },
        ]
      : [
          { to: '/catalogo', label: 'Catálogo' },
          { to: '/carrito', label: 'Carrito' },
          { to: '/mis-pedidos', label: 'Mis pedidos' },
        ]

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  const linkBase =
    'rounded-full px-4 py-1.5 text-sm font-medium transition focus:outline-none whitespace-nowrap'

  const activeCls = 'bg-emerald-500 text-white'
  const inactiveCls = 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'

  const mobileLinkBase =
    'w-full rounded-xl px-4 py-2.5 text-sm font-medium text-left transition focus:outline-none'

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-[#0B1120]/90 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-15 items-center justify-between gap-4">

            {/* Brand */}
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-base font-semibold text-white">
                SIEEG <span className="text-slate-500 font-normal">×</span> Syscom
              </span>
              {session && (
                <span className="hidden sm:inline-flex rounded-full border border-emerald-800 bg-emerald-950 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                  {roleLabel(session.role)}
                </span>
              )}
            </div>

            {/* Nav desktop */}
            <nav className="hidden md:flex items-center gap-1.5">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  className={({ isActive }) =>
                    `${linkBase} ${isActive ? activeCls : inactiveCls}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={handleLogout}
                className="ml-1 rounded-full border border-slate-700 px-4 py-1.5 text-sm font-medium text-slate-400 transition hover:border-red-900 hover:bg-red-950/40 hover:text-red-400 focus:outline-none"
              >
                Cerrar sesión
              </button>
            </nav>

            {/* Hamburger */}
            <button
              type="button"
              aria-label="Abrir menú"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex md:hidden flex-col gap-1.25 p-2 focus:outline-none"
            >
              <span className={`block h-0.5 w-5 rounded bg-slate-400 transition-transform ${menuOpen ? 'translate-y-1.75 rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 rounded bg-slate-400 transition-opacity ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block h-0.5 w-5 rounded bg-slate-400 transition-transform ${menuOpen ? '-translate-y-1.75 -rotate-45' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-slate-800 bg-[#0B1120] px-4 pb-4 pt-3 md:hidden">
            <nav className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/admin'}
                  onClick={() => setMenuOpen(false)}
                  className={({ isActive }) =>
                    `${mobileLinkBase} ${isActive ? 'bg-emerald-500 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-100'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => { setMenuOpen(false); handleLogout() }}
                className="mt-1 w-full rounded-xl border border-slate-700 px-4 py-2.5 text-left text-sm font-medium text-slate-400 transition hover:border-red-900 hover:bg-red-950/40 hover:text-red-400 focus:outline-none"
              >
                Cerrar sesión
              </button>
            </nav>
          </div>
        )}
      </header>

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}