import axios from 'axios'

const api = axios.create({ baseURL: '/api' })

export const orderApi = {
  getAll:       (params) => api.get('/orders', { params }),
  getStats:     ()       => api.get('/orders/stats'),
  getById:      (id)     => api.get(`/orders/${id}`),
  create:       (data)   => api.post('/orders', data),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  delete:       (id)     => api.delete(`/orders/${id}`),
}

export const customerApi = {
  getAll:  (params) => api.get('/customers', { params }),
  getById: (id)     => api.get(`/customers/${id}`),
  create:  (data)   => api.post('/customers', data),
  update:  (id, data) => api.put(`/customers/${id}`, data),
  delete:  (id)     => api.delete(`/customers/${id}`),
}
