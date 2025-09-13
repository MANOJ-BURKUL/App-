// pages/UserStoreList.js
import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { listStores, addRating, updateRating } from '../services/api';

function UserStoreList() {
  const { token } = useContext(AuthContext);
  const [stores, setStores] = useState([]);
  const [search, setSearch] = useState('');
  
  useEffect(() => {
    listStores(token, search).then(setStores).catch(console.error);
  }, [token, search]);

  const handleRate = async (storeId, rating) => {
    try {
      await addRating(token, storeId, rating);
      alert('Rating submitted');
    } catch (e) {
      if (e.message.includes('already exists')) {
        // Update instead
        await updateRating(token, storeId, rating);
        alert('Rating updated');
      } else alert(e.message);
    }
  };

  return (
    <div>
      <h2>Browse Stores</h2>
      <input placeholder="Search stores" value={search} onChange={e => setSearch(e.target.value)} />
      <ul>
        {stores.map(store => (
          <li key={store.id}>
            <strong>{store.name}</strong> - {store.address}
            <div>
              <label>Your Rating:</label>
              {[1,2,3,4,5].map(n => (
                <button key={n} onClick={() => handleRate(store.id, n)}>{n}☆</button>
              ))}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
export default UserStoreList;
