import { Link } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { formatCurrency } from '../utils/format'

export function AdminDashboardPage() {
  const { users, orders, products } = useAppStore()

  const companyUsers = users.filter((user) => user.role === 'empresa')
  const totalSales = orders.reduce((total, order) => total + order.total, 0)
  const totalUnits = orders.reduce((total, order) => total + order.items.reduce((sum, item) => sum + item.quantity, 0), 0)

  const cards = [
    { label: 'Empresas', value: companyUsers.length },
    { label: 'Órdenes', value: orders.length },
    { label: 'Unidades', value: totalUnits },
    { label: 'Ventas', value: formatCurrency(totalSales) },
  ]

  const quickLinks = [
    {
      to: '/admin/usuarios',
      title: 'Usuarios',
      description: 'Crea y gestiona accesos de empresas.',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-1a4 4 0 00-5-3.87M9 20H4v-1a4 4 0 015-3.87m6-4.13a4 4 0 11-8 0 4 4 0 018 0z" />
      ),
    },
    {
      to: '/admin/ordenes',
      title: 'Órdenes',
      description: 'Revisa todos los pedidos recibidos.',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
      ),
    },
    {
      to: '/catalogo',
      title: 'Catálogo',
      description: 'Productos, categorías y marcas.',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
      ),
    },
    {
      to: '/carrito',
      title: 'Vista empresa',
      description: 'Así ven la plataforma tus clientes.',
      icon: (
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm6 0c-3.3 4.5-9 6-12 6S3 16.5 3 12 8.7 6 12 6s8.7 1.5 9 6z" />
      ),
    },
  ]

  return (
    <div className="min-h-screen space-y-4 bg-[#0B1120] p-4 sm:p-6">

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white sm:text-xl">Panel de administración</h2>
        </div>
        <span className="rounded-full border border-emerald-800 bg-emerald-950 px-3 py-1 text-xs font-medium text-emerald-400">
          {products.length} productos activos
        </span>
      </div>

      {/* Métricas */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="relative overflow-hidden rounded-xl border border-slate-800 bg-[#111827] p-4">
            <div className="absolute left-0 top-0 h-full w-[3px] rounded-l-xl bg-emerald-500" />
            <p className="mb-2 text-xs uppercase tracking-widest text-slate-500">{card.label}</p>
            <p className="text-2xl font-semibold leading-none text-white sm:text-3xl">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Cuerpo */}
      <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">

        {/* Accesos rápidos */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-4 sm:p-5">
          <p className="text-sm font-semibold text-slate-200">Accesos rápidos</p>
          <p className="mb-4 mt-0.5 text-xs text-slate-500">Lo que más usas, a un clic.</p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {quickLinks.map((item) => (
              <Link
                key={item.title}
                to={item.to}
                className="group rounded-xl border border-slate-800 bg-[#0B1120] p-4 transition hover:border-emerald-700 hover:bg-emerald-950/30"
              >
                <div className="mb-3 flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-emerald-950 text-emerald-400 group-hover:border-emerald-700">
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} viewBox="0 0 24 24">
                    {item.icon}
                  </svg>
                </div>
                <p className="text-sm font-medium text-slate-200 group-hover:text-emerald-300">{item.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-slate-500">{item.description}</p>
              </Link>
            ))}
          </div>
        </div>

        {/* Estado actual */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-4 sm:p-5">
          <p className="text-sm font-semibold text-slate-200">Estado actual</p>
          <p className="mb-4 mt-0.5 text-xs text-slate-500">Números en tiempo real.</p>
          <div className="space-y-3">
            {[
              { label: 'Empresas activas', value: companyUsers.length },
              { label: 'Órdenes en circulación', value: orders.length },
              { label: 'Productos vigentes', value: products.length },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120] px-4 py-3.5"
              >
                <span className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
                  {stat.label}
                </span>
                <span className="text-xl font-semibold text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}