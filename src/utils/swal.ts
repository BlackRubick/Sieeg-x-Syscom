import Swal from 'sweetalert2'

const toastBase = Swal.mixin({
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2400,
  timerProgressBar: true,
  background: '#111827',
  color: '#e5e7eb',
  customClass: {
    popup: 'border border-slate-700 shadow-2xl',
    title: 'text-sm font-semibold',
    htmlContainer: 'text-sm',
  },
})

export function showToast(options: { icon: 'success' | 'error' | 'warning' | 'info'; title: string; text?: string }) {
  return toastBase.fire({
    icon: options.icon,
    title: options.title,
    text: options.text,
  })
}

export function confirmDanger(options: { title: string; text: string; confirmText?: string }) {
  return Swal.fire({
    icon: 'warning',
    title: options.title,
    text: options.text,
    showCancelButton: true,
    confirmButtonText: options.confirmText ?? 'Confirmar',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#ef4444',
    cancelButtonColor: '#334155',
    background: '#111827',
    color: '#e5e7eb',
  })
}
