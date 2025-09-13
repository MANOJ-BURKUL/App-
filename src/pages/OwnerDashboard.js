// pages/OwnerDashboard.js
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getOwnerRatings } from '../services/api';

function OwnerDashboard() {
  const { token } = useContext(AuthContext);
  const [data, setData] = useState([]);
  useEffect(() => {
    getOwnerRatings(token).then(setData).catch(console.error);
  }, [token]);

  return (
    <div>
      <h2>Store Owner Dashboard</h2>
      {data.map(store => (
        <div key={store.storeId}>
          <h3>{store.storeName} (Avg: {store.averageRating})</h3>
          <table>
            <thead><tr><th>User</th><th>Rating</th><th>Date</th></tr></thead>
            <tbody>
              {store.ratings.map((r,i) =>
                <tr key={i}><td>{r.user_name}</td><td>{r.rating}</td><td>{new Date(r.created_at).toLocaleString()}</td></tr>
              )}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
export default OwnerDashboard;
