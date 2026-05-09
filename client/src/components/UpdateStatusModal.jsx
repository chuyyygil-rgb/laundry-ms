import { useState } from 'react'
import { X } from 'lucide-react'
import { orderApi } from '../services/api'
import { useToast } from '../hooks/useToast'

const STATUSES = ['Pending', 'Washing', 'Drying', 'Ready', 'Completed', 'Cancelled']

export default function UpdateStatusModal({ order, onClose, onUpdated }) {
  const { error } = useToast()
  const [status, setStatus] = useState(order.status)
  const [saving, setSaving] = useState(false)

  const save = async () => {
    setSaving(true)
    try { await orderApi.updateStatus(order.id, status); onUpdated() }
    catch { error('Failed to update status') }
    finally { setSaving(false) }
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal modal-sm">
        <div className="modal-header">
          <h2>Update Status</h2>
          <button className="modal-close" onClick={onClose}><X size={19} /></button>
        </div>
        <p style={{ color: 'var(--muted)', fontSize: '0.875rem', marginBottom: 18 }}>
          Order <strong>{order.order_id}</strong> — {order.customer_name}
        </p>
        <div className="form-group">
          <label>New Status</label>
          <select value={status} onChange={e => setStatus(e.target.value)}>
            {STATUSES.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary" disabled={saving} onClick={save}>
            {saving ? 'Saving...' : 'Update Status'}
          </button>
        </div>
      </div>
    </div>
  )
}
