import { Routes, Route, NavLink } from 'react-router-dom'
import { LayoutDashboard, ShoppingBag, Users } from 'lucide-react'
import { ToastProvider } from './hooks/useToast'
import Dashboard from './pages/Dashboard'
import Orders from './pages/Orders'
import Customers from './pages/Customers'

export default function App() {
  return (
    <ToastProvider>
      <div className="layout">
        <aside className="sidebar">
          <div className="logo">Wash<span>Hub</span></div>
          <nav>
            <NavLink to="/" end className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              <LayoutDashboard size={17} /> Dashboard
            </NavLink>
            <NavLink to="/orders" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              <ShoppingBag size={17} /> Active Orders
            </NavLink>
            <NavLink to="/customers" className={({ isActive }) => 'nav-link' + (isActive ? ' active' : '')}>
              <Users size={17} /> Customers
            </NavLink>
          </nav>
          <div className="user-profile">
            <div className="avatar">AD</div>
            <div>
              <strong>Admin GIL</strong>
              <small>Owner</small>
            </div>
          </div>
        </aside>

        <main className="main">
          <Routes>
            <Route path="/"          element={<Dashboard />} />
            <Route path="/orders"    element={<Orders />} />
            <Route path="/customers" element={<Customers />} />
          </Routes>
        </main>
      </div>
    </ToastProvider>
  )
}
