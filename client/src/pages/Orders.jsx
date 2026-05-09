import { useState, useEffect, useCallback, useMemo } from 'react'
import { Search, Plus, RefreshCw, Trash2, ShoppingBag } from 'lucide-react'
import { orderApi } from '../services/api'
import { useToast } from '../hooks/useToast'
import AddOrderModal from '../components/AddOrderModal'
import UpdateStatusModal from '../components/UpdateStatusModal'
import { badgeClass, formatDue } from '../utils'

const PROGRESS = { Pending: 10, Washing: 50, Drying: 75, Ready: 100, Completed: 100, Cancelled: 0 }
const PROG_COLOR = { Pending: 'prog-yellow', Washing: 'prog-blue', Drying: 'prog-blue', Ready: 'prog-green', Completed: 'prog-green', Cancelled: 'prog-yellow' }

export default function Orders() {
  const { success, error } = useToast()
  const [orders, setOrders]     = useState([])
  const [loading, setLoading]   = useState(false)
  const [search, setSearch]     = useState('')
  const [filter, setFilter]     = useState('All')
  const [showAdd, setShowAdd]   = useState(false)
  const [selected, setSelected] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await orderApi.getAll({ search })
      setOrders(res.data.data.filter(o => !['Completed', 'Cancelled'].includes(o.status)))
    } catch { error('Failed to load orders') }
    finally { setLoading(false) }
  }, [search])

  useEffect(() => { load() }, [load])

  const filtered = useMemo(() => {
    if (filter === 'In Progress') return orders.filter(o => ['Washing', 'Drying'].includes(o.status))
    if (filter === 'Ready')       return orders.filter(o => o.status === 'Ready')
    return orders
  }, [orders, filter])

  const filters = [
    { label: 'All Active',       value: 'All',         count: orders.length },
    { label: 'In Progress',      value: 'In Progress', count: orders.filter(o => ['Washing','Drying'].includes(o.status)).length },
    { label: 'Ready for Pickup', value: 'Ready',       count: orders.filter(o => o.status === 'Ready').length },
  ]

  const handleDelete = async (order) => {
    if (!confirm(`Delete order ${order.order_id}?`)) return
    try { await orderApi.delete(order.id); success('Order deleted'); load() }
    catch { error('Failed to delete order') }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Active Orders</h1>
          <p>Manage and track ongoing laundry services</p>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <Search size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search by Customer or ID..." />
          </div>
          <button className="btn-primary" onClick={() => setShowAdd(true)}>
            <Plus size={15} /> New Order
          </button>
        </div>
      </div>

      <div className="stats-grid">
        {filters.map(f => (
          <div
            key={f.value}
            className={`card stat filter-card${filter === f.value ? ' active' : ''}`}
            onClick={() => setFilter(f.value)}
          >
            <p>{f.label}</p>
            <h3>{f.count}</h3>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Live Tracking</h2>
          <button className="btn-secondary" onClick={load}><RefreshCw size={13} /> Refresh</button>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : filtered.length === 0 ? (
          <div className="empty"><ShoppingBag size={38} /><p>No orders found</p></div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Order ID</th><th>Customer</th><th>Service</th>
                <th>Progress</th><th>Status</th><th>Due Time</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(o => (
                <tr key={o.id}>
                  <td><strong>{o.order_id}</strong></td>
                  <td>{o.customer_name}</td>
                  <td>{o.service_type}</td>
                  <td>
                    <div className="progress-wrap">
                      <div className={`progress-fill ${PROG_COLOR[o.status]}`} style={{ width: PROGRESS[o.status] + '%' }} />
                    </div>
                  </td>
                  <td><span className={`badge ${badgeClass(o.status)}`}>{o.status}</span></td>
                  <td>{formatDue(o.due_time)}</td>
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
