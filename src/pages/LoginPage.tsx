import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { roleLabel } from '../utils/roles'

const demoAccounts = ['admin@sieeg.com / Admin123!', 'empresa@sieeg.com / Empresa123!']

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { session, login } = useAppStore()
  const currentRole = session?.role
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const redirectTarget = currentRole === 'admin' ? '/admin' : currentRole === 'empresa' ? '/catalogo' : '/'

  const redirectedFromProtectedRoute =
    location.state && typeof location.state === 'object' && 'from' in location.state

  if (session) {
    return <Navigate to={redirectTarget} replace />
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-10 shadow-sm">

        {/* Logo */}
        <div className="mb-8 flex justify-center">
          <img
            src="/logo.ico"
            alt="Logo de SIEEG"
            className="w-48 object-contain"
          />
        </div>

        {/* Heading */}
        <h1 className="mb-1 text-2xl font-semibold tracking-tight text-white">Bienvenido de vuelta</h1>
        <p className="mb-7 text-sm leading-relaxed text-slate-400">Ingresa tus credenciales para continuar.</p>

        {/* Form */}
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault()
            setLoading(true)
            const result = login(email, password)
            setLoading(false)

            if (!result.success) {
              setError(result.message ?? 'No fue posible iniciar sesión.')
              return
            }

            setError('')
            navigate(redirectTarget, { replace: true })
          }}
        >
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-400">Correo electrónico</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-500"
              placeholder="usuario@sieeg.com"
              autoComplete="email"
              required
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-400">Contraseña</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2.5 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-emerald-500"
              placeholder="Tu contraseña"
              autoComplete="current-password"
              required
            />
          </label>

          {(redirectedFromProtectedRoute || error) && (
            <p className="rounded-lg border border-red-900/40 bg-red-950/30 px-4 py-3 text-sm text-red-400">
              {error || 'Debes iniciar sesión para continuar.'}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-emerald-500 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Validando acceso…' : 'Entrar'}
          </button>
        </form>

        {/* Divider */}
        <hr className="my-5 border-slate-800" />

        {/* Demo accounts */}
        <div>
          <p className="mb-2 text-xs font-medium text-slate-400">Cuentas de prueba</p>
          <ul className="space-y-1.5">
            {demoAccounts.map((account) => (
              <li key={account} className="flex items-center gap-2 text-xs text-slate-500">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                {account}
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-5 text-center text-xs text-slate-600">
          Sesión: {currentRole ? roleLabel(currentRole) : 'sin acceso activo'}
        </p>
      </div>
    </div>
  )
}