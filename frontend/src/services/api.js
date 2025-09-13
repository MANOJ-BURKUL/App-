// services/api.js
export const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5004/api';

async function request(path, method='GET', token=null, body=null) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}${path}`, { method, headers, body: body && JSON.stringify(body) });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.message || 'API error');
  }
  return res.json();
}

export async function login(email, password) {
  return request('/auth/login', 'POST', null, { email, password });
}

export async function signup(name, email, password) {
  return request('/auth/signup', 'POST', null, { name, email, password });
}

export async function getDashboardStats(token) {
  return request('/admin/stats', 'GET', token);
}
export async function getUserList(token) {
  return request('/admin/users', 'GET', token);
}
export async function getStoreList(token) {
  return request('/admin/stores', 'GET', token);
}

export async function listStores(token, query='') {
  const path = '/stores' + (query ? `?search=${encodeURIComponent(query)}` : '');
  return request(path, 'GET', token);
}
export async function getStoreDetails(token, id) {
  return request(`/stores/${id}`, 'GET', token);
}
export async function addRating(token, storeId, rating) {
  return request(`/stores/${storeId}/rating`, 'POST', token, { rating });
}
export async function updateRating(token, storeId, rating) {
  return request(`/stores/${storeId}/rating`, 'PUT', token, { rating });
}

export async function getOwnerRatings(token) {
  return request('/stores/owner/ratings', 'GET', token);
}
export async function changePassword(token, oldPassword, newPassword) {
  return request('/user/password', 'PUT', token, { oldPassword, newPassword });
}
