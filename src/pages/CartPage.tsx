import { Navigate } from 'react-router-dom'
import { useAppStore } from '../store/useAppStore'
import { formatCurrency } from '../utils/format'
import { showToast } from '../utils/swal'

export function CartPage() {
  const { session, cart, products, updateCartItem, removeFromCart, placeOrder } = useAppStore()

  if (session?.role !== 'empresa') {
    return <Navigate to="/catalogo" replace />
  }

  const items = cart
    .map((item) => {
      const product = products.find((c) => c.id === item.productId)
      if (!product) return null
      return { ...item, product, subtotal: product.price * item.quantity }
    })
    .filter(Boolean)

  const total = items.reduce((sum, item) => sum + (item?.subtotal ?? 0), 0)
  const totalUnits = items.reduce((sum, item) => sum + (item?.quantity ?? 0), 0)

  return (
    <div className="space-y-5">

      {/* Header */}
      <div>
        <h2 className="text-lg font-semibold text-white sm:text-xl">Carrito</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          {items.length === 0
            ? 'No tienes productos en el carrito.'
            : `${items.length} ${items.length === 1 ? 'producto' : 'productos'} · ${totalUnits} unidades`}
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_320px]">

        {/* Lista de productos */}
        <div className="space-y-3">
          {items.length === 0 ? (
            <div className="flex min-h-50 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-[#111827] p-10 text-center">
              <svg className="mb-3 h-8 w-8 text-slate-700" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 00-16.536-1.84M7.5 14.25L5.106 5.272M6 20.25a.75.75 0 11-1.5 0 .75.75 0 011.5 0zm12.75 0a.75.75 0 11-1.5 0 .75.75 0 011.5 0z" />
              </svg>
              <p className="text-sm text-slate-500">Tu carrito está vacío.</p>
              <p className="mt-1 text-xs text-slate-600">Agrega productos desde el catálogo.</p>
            </div>
          ) : (
            items.map((item) => (
              <article
                key={item!.product.id}
                className="rounded-2xl border border-slate-800 bg-[#111827] p-4 transition hover:border-slate-700"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                  {/* Info producto */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-950 text-sm font-semibold text-emerald-400">
                      {item!.product.name[0]?.toUpperCase()}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-200">{item!.product.name}</p>
                      <p className="text-xs text-slate-500">
                        <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">{item!.product.sku}</span>
                        <span className="ml-2">{formatCurrency(item!.product.price)} / u</span>
                      </p>
                    </div>
                  </div>

                  {/* Controles */}
                  <div className="flex items-center gap-2 self-end sm:self-auto">
                    <div className="flex items-center gap-1 rounded-xl border border-slate-700 bg-[#0B1120] px-1 py-1">
                      <button
                        type="button"
                        onClick={() => updateCartItem(item!.product.id, Math.max(1, item!.quantity - 1))}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-700 hover:text-white focus:outline-none"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" />
                        </svg>
                      </button>
                      <input
                        type="number"
                        min={1}
                        value={item!.quantity}
                        onChange={(e) => updateCartItem(item!.product.id, Number(e.target.value))}
                        className="w-10 bg-transparent text-center text-sm font-medium text-white outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => updateCartItem(item!.product.id, item!.quantity + 1)}
                        className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-700 hover:text-white focus:outline-none"
                      >
                        <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                        </svg>
                      </button>
                    </div>

                    <div className="min-w-20 text-right">
                      <p className="text-sm font-semibold text-white">{formatCurrency(item!.subtotal)}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(item!.product.id)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-900 bg-red-950/40 text-red-400 transition hover:bg-red-950 hover:text-red-300 focus:outline-none"
                    >
                      <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1m-4 0h10" />
                      </svg>
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Resumen */}
        <aside className="h-fit rounded-2xl border border-slate-800 bg-[#111827] p-5">
          <p className="mb-4 text-sm font-semibold text-slate-200">Resumen del pedido</p>

          <div className="space-y-2.5 text-sm">
            <div className="flex items-center justify-between text-slate-400">
              <span>Productos</span>
              <span>{items.length}</span>
            </div>
            <div className="flex items-center justify-between text-slate-400">
              <span>Unidades</span>
              <span>{totalUnits}</span>
            </div>
            <div className="my-3 border-t border-slate-800" />
            <div className="flex items-center justify-between">
              <span className="text-slate-400">Total</span>
              <span className="text-lg font-semibold text-white">{formatCurrency(total)}</span>
            </div>
          </div>

          <button
            type="button"
            disabled={items.length === 0}
            onClick={async () => {
              const result = placeOrder()
              await showToast({
                icon: result.success ? 'success' : 'error',
                title: result.success ? 'Pedido generado' : 'No se pudo generar el pedido',
                text: result.success ? 'El pedido se creó correctamente.' : result.message ?? 'No se pudo generar el pedido.',
              })
            }}
            className="mt-5 w-full rounded-xl bg-emerald-500 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none"
          >
            Generar pedido
          </button>

          {items.length === 0 && (
            <p className="mt-2.5 text-center text-xs text-slate-600">Agrega productos para continuar.</p>
          )}
        </aside>
      </div>
    </div>
  )
}