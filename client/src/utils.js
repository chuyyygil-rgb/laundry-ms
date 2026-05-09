export const fmt = (val) =>
  Number(val || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })

export const badgeClass = (status) => ({
  Pending:   'badge-pending',
  Washing:   'badge-washing',
  Drying:    'badge-drying',
  Ready:     'badge-ready',
  Completed: 'badge-completed',
  Cancelled: 'badge-cancelled',
}[status] || 'badge-pending')

export const formatDue = (dt) => {
  if (!dt) return '—'
  const d = new Date(dt)
  const now = new Date()
  if (d < now) return 'Overdue'
  const time = d.toLocaleTimeString('en-PH', { hour: '2-digit', minute: '2-digit' })
  const day  = d.toDateString() === now.toDateString() ? 'Today' : d.toLocaleDateString('en-PH')
  return `${time} ${day}`
}
