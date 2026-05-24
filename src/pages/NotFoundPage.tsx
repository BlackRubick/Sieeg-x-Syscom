import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 text-center text-slate-100">
      <div className="max-w-lg rounded-4xl border border-white/10 bg-slate-900/80 p-8 shadow-2xl shadow-black/30">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/80">404</p>
        <h1 className="font-display mt-4 text-4xl font-bold text-white">Página no encontrada</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">La ruta solicitada no existe o no está disponible para tu sesión actual.</p>
        <Link to="/" className="mt-6 inline-flex rounded-2xl bg-cyan-400 px-4 py-3 font-semibold text-slate-950 transition hover:bg-cyan-300">Volver al inicio</Link>
      </div>
    </div>
  )
}