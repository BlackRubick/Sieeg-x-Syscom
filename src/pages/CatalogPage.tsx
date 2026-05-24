import { useMemo, useState } from 'react'
import { useAppStore } from '../store/useAppStore'
import { formatCurrency } from '../utils/format'

export function CatalogPage() {
  const { session, categories, brands, products, addToCart } = useAppStore()
  const [categoryId, setCategoryId] = useState('all')
  const [brandId, setBrandId] = useState('all')
  const [notice, setNotice] = useState('')

  const visibleProducts = useMemo(
    () => products.filter((product) => (categoryId === 'all' || product.categoryId === categoryId) && (brandId === 'all' || product.brandId === brandId)),
    [brandId, categoryId, products],
  )

  return (
    <div className="space-y-6">
      <section className="rounded-4xl border border-white/10 bg-slate-900/80 p-6 shadow-xl shadow-black/20">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-200/80">Catálogo</p>
            <h2 className="font-display mt-2 text-3xl font-bold text-white">Productos SIEEG</h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-slate-300">
            Sesión activa: <span className="font-semibold text-white">{session?.role ?? 'sin sesión'}</span>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Categoría</span>
            <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/70 focus:bg-white/10">
              <option value="all">Todas las categorías</option>
              {categories.map((category) => <option key={category.id} value={category.id}>{category.name}</option>)}
            </select>
          </label>

          <label className="space-y-2">
            <span className="text-sm font-medium text-slate-200">Marca</span>
            <select value={brandId} onChange={(event) => setBrandId(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 outline-none focus:border-cyan-400/70 focus:bg-white/10">
              <option value="all">Todas las marcas</option>
              {brands.map((brand) => <option key={brand.id} value={brand.id}>{brand.name}</option>)}
            </select>
          </label>
        </div>
      </section>

      {notice ? <div className="rounded-2xl border border-emerald-400/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-100">{notice}</div> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {visibleProducts.map((product) => {
          const category = categories.find((item) => item.id === product.categoryId)
          const brand = brands.find((item) => item.id === product.brandId)

          return (
            <article key={product.id} className="flex flex-col justify-between rounded-3xl border border-white/10 bg-slate-900/85 p-5 shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:border-cyan-400/20">
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">{brand?.name}</p>
                    <h3 className="mt-2 text-xl font-semibold text-white">{product.name}</h3>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">{product.stock} en stock</span>
                </div>

                <p className="mt-4 text-sm leading-6 text-slate-400">{product.description}</p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{category?.name}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">{product.sku}</span>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <p className="text-2xl font-bold text-white">{formatCurrency(product.price)}</p>
                <button
                  type="button"
                  onClick={() => {
                    if (session?.role !== 'empresa') {
                      setNotice('Solo los usuarios empresa pueden agregar al carrito.')
                      return
                    }

                    addToCart(product.id)
                    setNotice(`${product.name} agregado al carrito.`)
                  }}
                  className="rounded-2xl bg-cyan-400 px-4 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:bg-slate-700 disabled:text-slate-400"
                >
                  {session?.role === 'empresa' ? 'Agregar al carrito' : 'Solo lectura'}
                </button>
              </div>
            </article>
          )
        })}
      </section>
    </div>
  )
}