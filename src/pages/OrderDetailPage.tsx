import { useNavigate, useParams } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { formatCurrency, formatDateTime } from '../utils/format'

export function OrderDetailPage() {
  const { orderId } = useParams()
  const navigate = useNavigate()
  const { orders, users } = useAppStore()

  const order = orders.find((o) => o.id === orderId)

  if (!order) {
    return (
      <div className="flex min-h-50 items-center justify-center rounded-2xl border border-slate-800 bg-[#111827] p-8 text-sm text-slate-500">
        Orden no encontrada.
      </div>
    )
  }

  const companyUser = users.find((u) => u.id === order.companyUserId)

  const statusColors: Record<string, string> = {
    Pendiente: 'bg-amber-950 text-amber-400 border-amber-800',
    Confirmado: 'bg-emerald-950 text-emerald-400 border-emerald-800',
    Despachado: 'bg-cyan-950 text-cyan-400 border-cyan-800',
  }
  const statusCls = statusColors[order.status] ?? 'bg-slate-800 text-slate-400 border-slate-700'

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mb-3 flex items-center gap-1.5 text-xs text-slate-500 transition hover:text-slate-300 focus:outline-none"
          >
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
            Volver
          </button>
          <h2 className="text-lg font-semibold text-white sm:text-xl">{order.companyName}</h2>
          <p className="mt-0.5 text-xs text-slate-500">{formatDateTime(order.createdAt)}</p>
        </div>
        <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium capitalize ${statusCls}`}>
          {order.status}
        </span>
      </div>

      {/* Info empresa + resumen */}
      <div className="grid gap-4 sm:grid-cols-3">

        {/* Empresa */}
        <div className="rounded-2xl border border-slate-800 bg-[#111827] p-5">
          <p className="mb-3 text-xs font-medium uppercase tracking-wider text-slate-500">Empresa</p>
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-950 text-sm font-semibold text-emerald-400">
              {order.companyName?.[0]?.toUpperCase() ?? '?'}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-200">{order.companyName}</p>
              <p className="text-xs text-slate-500">{companyUser?.name ?? '—'}</p>
            </div>
          </div>
          {companyUser?.email && (
            <p className="mt-3 truncate text-xs text-slate-500">{companyUser.email}</p>
          )}
        </div>

        {/* Total */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-5">
          <div className="absolute left-0 top-0 h-full w-0.75 rounded-l-2xl bg-emerald-500" />
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">Total de la orden</p>
          <p className="text-3xl font-semibold text-white">{formatCurrency(order.total)}</p>
        </div>

        {/* Unidades */}
        <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] p-5">
          <div className="absolute left-0 top-0 h-full w-0.75 rounded-l-2xl bg-emerald-500" />
          <p className="mb-1 text-xs font-medium uppercase tracking-wider text-slate-500">Productos</p>
          <p className="text-3xl font-semibold text-white">{order.items.length}</p>
          <p className="mt-0.5 text-xs text-slate-500">
            {order.items.reduce((s, i) => s + i.quantity, 0)} unidades en total
          </p>
        </div>
      </div>

      {/* Tabla de productos */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]">
        <div className="border-b border-slate-800 px-5 py-4">
          <p className="text-sm font-semibold text-slate-200">Detalle de productos</p>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Producto</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">SKU</th>
                <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Cant.</th>
                <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500 hidden sm:table-cell">Precio unit.</th>
                <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Subtotal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {order.items.map((it) => (
                <tr key={`${order.id}-${it.productId}`} className="transition hover:bg-slate-800/40">
                  <td className="px-5 py-3.5">
                    <span className="font-medium text-slate-200">{it.productName}</span>
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-slate-400">{it.sku}</span>
                  </td>
                  <td className="px-5 py-3.5 text-right text-slate-400">{it.quantity}</td>
                  <td className="hidden px-5 py-3.5 text-right text-slate-400 sm:table-cell">{formatCurrency(it.unitPrice)}</td>
                  <td className="px-5 py-3.5 text-right font-medium text-slate-200">{formatCurrency(it.subtotal)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t border-slate-700">
                <td colSpan={4} className="px-5 py-4 text-right text-sm text-slate-400 hidden sm:table-cell">Total</td>
                <td colSpan={4} className="px-5 py-4 text-right text-sm text-slate-400 sm:hidden">Total</td>
                <td className="px-5 py-4 text-right text-base font-semibold text-white">{formatCurrency(order.total)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  )
}

export default OrderDetailPage