import { useMemo, useState, type FormEvent } from 'react'
import { useAppStore } from '../store/useAppStore'
import { confirmDanger, showToast } from '../utils/swal'

type FormState = {
  name: string
  email: string
  companyName: string
  password: string
  active?: boolean
}

const INITIAL_FORM: FormState = { name: '', email: '', companyName: '', password: '', active: true }

const fields: Array<{ key: Exclude<keyof FormState, 'active'>; label: string; type: string }> = [
  { key: 'name', label: 'Nombre del responsable', type: 'text' },
  { key: 'companyName', label: 'Nombre de la empresa', type: 'text' },
  { key: 'email', label: 'Correo de acceso', type: 'email' },
  { key: 'password', label: 'Contraseña temporal', type: 'password' },
]

export function AdminUsersPage() {
  const { users, createCompanyUser, updateCompanyUser, deleteCompanyUser } = useAppStore()
  const companyUsers = useMemo(() => users.filter((u) => u.role === 'empresa'), [users])

  const [open, setOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [form, setForm] = useState<FormState>(INITIAL_FORM)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')

  const filtered = companyUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()) ||
      u.companyName?.toLowerCase().includes(search.toLowerCase()),
  )

  const handleClose = () => {
    setOpen(false)
    setForm(INITIAL_FORM)
    setEditingId(null)
    setError('')
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (editingId) {
      const result = updateCompanyUser(editingId, form)
      if (!result.success) {
        setError(result.message ?? 'No fue posible actualizar el usuario.')
        await showToast({ icon: 'error', title: 'No se pudo actualizar', text: result.message ?? 'No fue posible actualizar el usuario.' })
        return
      }
      setError('')
      await showToast({ icon: 'success', title: 'Cliente actualizado', text: 'Los cambios se guardaron correctamente.' })
      setTimeout(() => handleClose(), 900)
      return
    }
    const result = createCompanyUser(form)
    if (!result.success) {
      setError(result.message ?? 'No fue posible crear el usuario.')
      await showToast({ icon: 'error', title: 'No se pudo crear', text: result.message ?? 'No fue posible crear el usuario.' })
      return
    }
    setError('')
    setForm(INITIAL_FORM)
    await showToast({ icon: 'success', title: 'Cliente registrado', text: 'El usuario se creó correctamente.' })
    setTimeout(() => handleClose(), 1200)
  }

  const handleEdit = (userId: string) => {
    const user = users.find((u) => u.id === userId)
    if (!user) return
    setEditingId(user.id)
    setForm({ name: user.name, email: user.email, companyName: user.companyName, password: '', active: user.active ?? true })
    setOpen(true)
  }

  const handleDelete = async (userId: string) => {
    const result = await confirmDanger({
      title: 'Eliminar cliente',
      text: '¿Eliminar este cliente? Esta acción es irreversible.',
      confirmText: 'Eliminar',
    })

    if (!result.isConfirmed) return
    deleteCompanyUser(userId)
    await showToast({ icon: 'success', title: 'Cliente eliminado', text: 'El usuario fue eliminado correctamente.' })
  }

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-white sm:text-xl">Clientes</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            {companyUsers.length} {companyUsers.length === 1 ? 'empresa registrada' : 'empresas registradas'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex items-center gap-2 rounded-xl bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600 focus:outline-none"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
          Registrar cliente
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z" />
        </svg>
        <input
          type="text"
          placeholder="Buscar por empresa, responsable o correo…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-slate-800 bg-[#111827] py-2.5 pl-9 pr-4 text-sm text-slate-200 placeholder:text-slate-600 outline-none focus:border-emerald-600"
        />
      </div>

      {/* Tabla */}
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#111827]">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="border-b border-slate-800">
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Empresa</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 hidden sm:table-cell">Responsable</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500 hidden lg:table-cell">Correo</th>
                <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-slate-500">Estado</th>
                <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-slate-500">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-sm text-slate-600">
                    {search ? 'Sin resultados para esa búsqueda.' : 'Aún no hay clientes registrados.'}
                  </td>
                </tr>
              ) : (
                filtered.map((user) => (
                  <tr key={user.id} className="group transition hover:bg-slate-800/40">

                    {/* Empresa */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-950 text-xs font-semibold text-emerald-400">
                          {user.companyName?.[0]?.toUpperCase() ?? '?'}
                        </div>
                        <span className="font-medium text-slate-200">{user.companyName}</span>
                      </div>
                    </td>

                    {/* Responsable */}
                    <td className="hidden px-5 py-3.5 text-slate-400 sm:table-cell">{user.name}</td>

                    {/* Correo */}
                    <td className="hidden px-5 py-3.5 text-slate-500 lg:table-cell">{user.email}</td>

                    {/* Estado */}
                    <td className="px-5 py-3.5">
                      {user.active === false ? (
                        <span className="inline-flex rounded-full border border-red-800 bg-red-950 px-2.5 py-0.5 text-xs font-medium text-red-400">
                          Desactivado
                        </span>
                      ) : (
                        <span className="inline-flex rounded-full border border-emerald-800 bg-emerald-950 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                          Activo
                        </span>
                      )}
                    </td>

                    {/* Acciones */}
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => handleEdit(user.id)}
                          className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-slate-600 hover:text-white focus:outline-none"
                        >
                          <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536M9 11l6.536-6.536a2 2 0 012.828 2.828L11.828 13.828A2 2 0 0111 14.414l-3 .586.586-3A2 2 0 019 11z" />
                          </svg>
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(user.id)}
                          className="flex items-center gap-1.5 rounded-lg border border-red-900 bg-red-950/40 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-950 hover:text-red-300 focus:outline-none"
                        >
                          <svg className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6M9 7h6m2 0a1 1 0 00-1-1h-4a1 1 0 00-1 1m-4 0h10" />
                          </svg>
                          Eliminar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) handleClose() }}
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-[#111827] p-6 shadow-2xl">

            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-semibold text-white">
                  {editingId ? 'Editar cliente' : 'Registrar cliente'}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">
                  {editingId ? 'Modifica los datos del cliente.' : 'Completa los datos para crear el acceso.'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg p-1.5 text-slate-500 transition hover:bg-slate-800 hover:text-slate-300 focus:outline-none"
              >
                <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {fields.map(({ key, label, type }) => (
                <label key={key} className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-400">{label}</span>
                  <input
                    type={type}
                    value={form[key]}
                    onChange={(e) => setForm((c) => ({ ...c, [key]: (e.target as HTMLInputElement).value } as FormState))}
                    className="w-full rounded-xl border border-slate-700 bg-[#0B1120] px-3.5 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 outline-none transition focus:border-emerald-600"
                    placeholder={label}
                    required={key !== 'password' || !editingId}
                  />
                </label>
              ))}

              {editingId && (
                <p className="text-xs text-slate-600">Deja la contraseña vacía para no modificarla.</p>
              )}

              <label className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-[#0B1120] px-3.5 py-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.active === false}
                  onChange={(e) => setForm((c) => ({ ...c, active: !e.target.checked }))}
                  className="h-3.5 w-3.5 accent-emerald-500"
                />
                <span className="text-xs text-slate-400">Desactivar usuario</span>
              </label>

              {error && (
                <p className="rounded-xl border border-red-900/40 bg-red-950/30 px-4 py-2.5 text-xs text-red-400">
                  {error}
                </p>
              )}
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 rounded-xl border border-slate-700 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-slate-800 focus:outline-none"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-emerald-500 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600 focus:outline-none"
                >
                  {editingId ? 'Guardar cambios' : 'Crear cliente'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}