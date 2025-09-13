// pages/AdminDashboard.js
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getDashboardStats, getUserList, getStoreList } from '../services/api';

function AdminDashboard() {
  const { token } = useContext(AuthContext);
  const [stats, setStats] = useState({});
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    getDashboardStats(token).then(setStats).catch(console.error);
    getUserList(token).then(setUsers).catch(console.error);
    getStoreList(token).then(setStores).catch(console.error);
  }, [token]);

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <div>
        <span>Total Users: {stats.users}</span>
        <span>Total Stores: {stats.stores}</span>
        <span>Total Ratings: {stats.ratings}</span>
      </div>
      <h3>All Users</h3>
      <table>
        <thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead>
        <tbody>
          {users.map(u => <tr key={u.id}><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td></tr>)}
        </tbody>
      </table>
      <h3>All Stores</h3>
      <table>
        <thead><tr><th>Name</th><th>Address</th><th>Owner</th></tr></thead>
        <tbody>
          {stores.map(s => <tr key={s.id}><td>{s.name}</td><td>{s.address}</td><td>{s.owner_name}</td></tr>)}
        </tbody>
      </table>
    </div>
  );
}

export default AdminDashboard;
