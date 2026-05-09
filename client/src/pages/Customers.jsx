import { useState, useEffect, useCallback } from 'react'
import { Search, Plus, RefreshCw, Pencil, Trash2, Users, X } from 'lucide-react'
import { customerApi } from '../services/api'
import { useToast } from '../hooks/useToast'

const EMPTY = { name: '', phone: '', email: '', address: '' }

export default function Customers() {
  const { success, error } = useToast()
  const [customers, setCustomers] = useState([])
  const [loading, setLoading]     = useState(false)
  const [saving, setSaving]       = useState(false)
  const [search, setSearch]       = useState('')
  const [modal, setModal]         = useState(false)
  const [editing, setEditing]     = useState(null)
  const [form, setForm]           = useState(EMPTY)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const res = await customerApi.getAll({ search })
      setCustomers(res.data.data)
    } catch { error('Failed to load customers') }
    finally { setLoading(false) }
  }, [search])

  useEffect(() => { load() }, [load])

  const openModal = (c = null) => {
    setEditing(c)
    setForm(c ? { name: c.name, phone: c.phone, email: c.email || '', address: c.address || '' } : EMPTY)
    setModal(true)
  }
  const closeModal = () => { setModal(false); setEditing(null) }

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const save = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      if (editing) { await customerApi.update(editing.id, form); success('Customer updated!') }
      else         { await customerApi.create(form);             success('Customer added!') }
      closeModal(); load()
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save customer')
    } finally { setSaving(false) }
  }

  const remove = async (c) => {
    if (!confirm(`Delete "${c.name}"? This will also delete their orders.`)) return
    try { await customerApi.delete(c.id); success('Customer deleted'); load() }
    catch { error('Failed to delete customer') }
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Customers</h1>
          <p>Manage your customer database</p>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <Search size={14} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search customers..." />
          </div>
          <button className="btn-primary" onClick={() => openModal()}>
            <Plus size={15} /> Add Customer
          </button>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h2>Customer List <span style={{ color: 'var(--muted)', fontWeight: 400, fontSize: '0.875rem' }}>({customers.length})</span></h2>
          <button className="btn-secondary" onClick={load}><RefreshCw size={13} /> Refresh</button>
        </div>

        {loading ? (
          <div className="loading"><div className="spinner" /> Loading...</div>
        ) : customers.length === 0 ? (
          <div className="empty"><Users size={38} /><p>No customers found</p></div>
        ) : (
          <table>
            <thead>
              <tr><th>#</th><th>Name</th><th>Phone</th><th>Email</th><th>Address</th><th>Joined</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {customers.map((c, i) => (
                <tr key={c.id}>
                  <td>{i + 1}</td>
                  <td><strong>{c.name}</strong></td>
                  <td>{c.phone}</td>
                  <td>{c.email || '—'}</td>
                  <td>{c.address || '—'}</td>
                  <td>{new Date(c.created_at).toLocaleDateString('en-PH')}</td>
                  <td>
                    <div className="action-group">
                      <button className="btn-icon btn-edit" onClick={() => openModal(c)}><Pencil size={12} /> Edit</button>
                      <button className="btn-icon btn-delete" onClick={() => remove(c)}><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {modal && (
        <div className="overlay" onClick={e => e.target === e.currentTarget && closeModal()}>
          <div className="modal">
            <div className="modal-header">
              <h2>{editing ? 'Edit Customer' : 'Add Customer'}</h2>
              <button className="modal-close" onClick={closeModal}><X size={19} /></button>
            </div>
            <form onSubmit={save}>
              <div className="form-row">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input value={form.name} onChange={set('name')} placeholder="Juan Dela Cruz" required />
                </div>
                <div className="form-group">
                  <label>Phone *</label>
                  <input value={form.phone} onChange={set('phone')} placeholder="09XXXXXXXXX" required />
                </div>
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" value={form.email} onChange={set('email')} placeholder="juan@email.com" />
              </div>
              <div className="form-group">
                <label>Address</label>
                <textarea value={form.address} onChange={set('address')} rows={2} placeholder="Street, City" />
              </div>
              <div className="modal-footer">
                <button type="button" className="btn-secondary" onClick={closeModal}>Cancel</button>
                <button type="submit" className="btn-primary" disabled={saving}>
                  {saving ? 'Saving...' : editing ? 'Save Changes' : 'Add Customer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
