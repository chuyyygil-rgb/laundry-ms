import { useState, useEffect, useCallback } from 'react'
import { Search, Plus, RefreshCw, Trash2, ShoppingBag } from 'lucide-react'
import { orderApi } from '../services/api'
import { useToast } from '../hooks/useToast'
import AddOrderModal from '../components/AddOrderModal'
import UpdateStatusModal from '../components/UpdateStatusModal'
import { badgeClass, fmt } from '../utils'

export default function Dashboard() {
  const { success, error } = useToast()
  const [orders, setOrders]       = useState([])
  const [stats, setStats]         = useState({ daily_revenue: 0, pending_pickup: 0, in_machines: 0 })
  const [loading, setLoading]     = useState(false)
  const [search, setSearch]       = useState('')
  const [showAdd, setShowAdd]     = useState(false)
  const [selected, setSelected]   = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [o, s] = await Promise.all([orderApi.getAll({ search }), orderApi.getStats()])
      setOrders(o.data.data)
      setStats(s.data.data)
    } catch { error('Failed to load data') }
    finally { setLoading(false) }
  }, [search])

  useEffect(() => { load() }, [load])

  const handleDelete = async (order) => {
    if (!confirm(`Delete order ${order.order_id}?`)) return
    try { await orderApi.delete(order.id); success('Order deleted'); load() }
    catch { error('Failed to delete order') }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Operations Overview</h1>
          <p>Real-time laundry management dashboard</p>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <Search size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search Order ID or Customer..." />
          </div>
          <button className="btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={15} /> Add Order
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card stat">
          <p>Daily Revenue</p>
          <h3>₱{fmt(stats.daily_revenue)}</h3>
          <span className="trend positive">Today's earnings</span>
        </div>
        <div className="card stat">
          <p>Pending Pickup</p>
          <h3>{stats.pending_pickup}</h3>
          <span className="trend neutral">Awaiting processing</span>
        </div>
        <div className="card stat">
          <p>In Machines</p>
          <h3>{stats.in_machines}</h3>
          <span className="trend positive">Washing / Drying</span>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Live Order Queue</h2>
          <button className="btn-secondary" onClick={load}><RefreshCw size={13} /> Refresh</button>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading orders...</div>
        ) : orders.length === 0 ? (
          <div className="empty"><ShoppingBag size={38} /><p>No orders found</p></div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th><th>Customer</th><th>Weight</th>
                <th>Cost</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o.id}>
                  <td><strong>{o.order_id}</strong></td>
                  <td>{o.customer_name}</td>
                  <td>{o.weight} kg</td>
                  <td>₱{fmt(o.cost)}</td>
                  <td><span className={`badge ${badgeClass(o.status)}`}>{o.status}</span></td>
                  <td>
                    <div className="action-group">
                      <button className="btn-icon btn-edit" onClick={() => setSelected(o)}>
                        <RefreshCw size={12} /> Update
                      </button>
                      <button className="btn-icon btn-delete" onClick={() => handleDelete(o)}>
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {showAdd  && <AddOrderModal    onClose={() => setShowAdd(false)}  onCreated={() => { setShowAdd(false);  success('Order created!'); load() }} />}
      {selected && <UpdateStatusModal order={selected} onClose={() => setSelected(null)} onUpdated={() => { setSelected(null); success('Status updated!'); load() }} />}
    </div>
  )
}
