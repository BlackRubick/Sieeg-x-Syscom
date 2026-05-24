import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import { ProtectedRoute } from './components/ProtectedRoute'
import { useAppStore } from './store/useAppStore'
import { AppStoreProvider } from './store/AppStore'
import { AdminDashboardPage } from './pages/AdminDashboardPage'
import { AdminUsersPage } from './pages/AdminUsersPage'
import { CartPage } from './pages/CartPage'
import { CatalogPage } from './pages/CatalogPage'
import { LoginPage } from './pages/LoginPage'
import { NotFoundPage } from './pages/NotFoundPage'
import { OrdersPage } from './pages/OrdersPage'
import { OrderDetailPage } from './pages/OrderDetailPage'

function RoleHomeRedirect() {
  const { session } = useAppStore()

  if (!session) {
    return <Navigate to="/login" replace />
  }

  return <Navigate to={session.role === 'admin' ? '/admin' : '/catalogo'} replace />
}

export default function App() {
  return (
    <AppStoreProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoute />}>
            <Route element={<AppShell />}>
              <Route path="/" element={<RoleHomeRedirect />} />
              <Route path="/catalogo" element={<CatalogPage />} />
              <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
                <Route path="/admin" element={<AdminDashboardPage />} />
                <Route path="/admin/usuarios" element={<AdminUsersPage />} />
                <Route path="/admin/ordenes" element={<OrdersPage />} />
                <Route path="/admin/ordenes/:orderId" element={<OrderDetailPage />} />
              </Route>
              <Route element={<ProtectedRoute allowedRoles={['empresa']} />}>
                <Route path="/carrito" element={<CartPage />} />
                <Route path="/mis-pedidos" element={<OrdersPage />} />
                <Route path="/mis-pedidos/:orderId" element={<OrderDetailPage />} />
              </Route>
            </Route>
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </AppStoreProvider>
  )
}
