import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import API from "../services/api";

function StoreDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [store, setStore] = useState(null);
  const [rating, setRating] = useState(0);

  useEffect(() => {
    API.get(`/stores/${id}`).then(res => setStore(res.data));
  }, [id]);

  const submitRating = async () => {
    try {
      await API.post(`/stores/${id}/rating`, { rating });
      alert("Rating submitted!");
    } catch {
      await API.put(`/stores/${id}/rating`, { rating });
      alert("Rating updated!");
    }
  };

  if (!store) return <p>Loading...</p>;

  return (
    <div className="p-4">
      <h2 className="text-xl">{store.name}</h2>
      <p>{store.address}</p>
      <p>Average Rating: {store.avg_rating}</p>
      {user?.role === "user" && (
        <div>
          <label>Your Rating:</label>
          <select value={rating} onChange={e => setRating(Number(e.target.value))}>
            {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
          </select>
          <button onClick={submitRating} className="ml-2 bg-blue-500 text-white p-1">Submit</button>
        </div>
      )}
    </div>
  );
}

export default StoreDetails;
