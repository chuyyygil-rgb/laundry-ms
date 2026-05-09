import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { orderApi, customerApi } from '../services/api'
import { useToast } from '../hooks/useToast'

const PRICE = { 'Wash & Fold': 35, 'Wash & Iron': 45, 'Dry Clean': 60, 'Express': 70 }
const EMPTY = { customer_id: '', service_type: 'Wash & Fold', weight: '', due_time: '', notes: '' }

export default function AddOrderModal({ onClose, onCreated }) {
  const { error } = useToast()
  const [customers, setCustomers] = useState([])
  const [form, setForm]           = useState(EMPTY)
  const [saving, setSaving]       = useState(false)

  useEffect(() => {
    customerApi.getAll().then(r => setCustomers(r.data.data)).catch(() => error('Failed to load customers'))
  }, [])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const cost = form.weight
    ? (parseFloat(form.weight) * (PRICE[form.service_type] || 35)).toFixed(2)
    : '0.00'

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await orderApi.create(form)
      onCreated()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to create order')
    } finally { setSaving(false) }
  }

  return (
    <div className="overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <h2>New Order</h2>
          <button className="modal-close" onClick={onClose}><X size={19} /></button>
        </div>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Customer *</label>
            <select value={form.customer_id} onChange={set('customer_id')} required>
              <option value="" disabled>Select a customer</option>
              {customers.map(c => (
                <option key={c.id} value={c.id}>{c.name} — {c.phone}</option>
              ))}
            </select>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Service Type *</label>
              <select value={form.service_type} onChange={set('service_type')}>
                {Object.keys(PRICE).map(s => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Weight (kg) *</label>
              <input type="number" step="0.1" min="0.1" value={form.weight} onChange={set('weight')} placeholder="e.g. 4.5" required />
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Estimated Cost</label>
              <input value={`₱${cost}`} readOnly className="readonly-input" />
            </div>
            <div className="form-group">
              <label>Due Time</label>
              <input type="datetime-local" value={form.due_time} onChange={set('due_time')} />
            </div>
          </div>
          <div className="form-group">
            <label>Notes</label>
            <textarea value={form.notes} onChange={set('notes')} rows={2} placeholder="Special instructions..." />
          </div>
          <div className="modal-footer">
            <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={saving}>
              {saving ? 'Creating...' : 'Create Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
