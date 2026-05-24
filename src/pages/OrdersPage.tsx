import { Link } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { formatCurrency, formatDateTime } from '../utils/format'

export function OrdersPage() {
  const { session, orders } = useAppStore()

  const visibleOrders = session?.role === 'admin' ? orders : orders.filter((order) => order.companyUserId === session?.userId)

  const makeDetailPath = (orderId: string) => {
    return session?.role === 'admin' ? `/admin/ordenes/${orderId}` : `/mis-pedidos/${orderId}`
  }

  return (
    <section className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/80">Órdenes</p>
          <h2 className="font-display mt-2 text-3xl font-bold text-white">{session?.role === 'admin' ? 'Todas las órdenes' : 'Historial de pedidos'}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-400">Haz clic en una orden para ver los detalles completos.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
          Total visible: <span className="font-semibold text-white">{visibleOrders.length}</span>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleOrders.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-white/15 bg-white/5 p-8 text-center text-slate-400">Aún no hay órdenes para mostrar.</div>
        ) : (
          visibleOrders.map((order) => {
            const itemsCount = order.items.reduce((s, it) => s + it.quantity, 0)
            return (
              <Link key={order.id} to={makeDetailPath(order.id)} className="block rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:scale-[1.01]">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{order.companyName}</h3>
                    <p className="mt-1 text-sm text-slate-400">{formatDateTime(order.createdAt)}</p>
                  </div>
                  <div className="text-right text-sm text-slate-300">
                    <div className="mb-1">
                      <span className="inline-block rounded-full border border-white/10 bg-slate-950 px-3 py-1 text-xs">{order.status}</span>
                    </div>
                    <div className="font-semibold text-white">{formatCurrency(order.total)}</div>
                    <div className="text-xs text-slate-400">{itemsCount} artículos</div>
                  </div>
                </div>
              </Link>
            )
          })
        )}
      </div>
    </section>
  )
}