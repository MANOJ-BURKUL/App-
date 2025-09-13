// controllers/storeController.js
const pool = require('../config/db');

// List/search stores (for users or any auth)
exports.listStores = async (req, res) => {
  const { search, sortBy, order } = req.query;
  let sql = 'SELECT id, name, address FROM stores';
  const params = [];
  if (search) {
    params.push(`%${search}%`);
    sql += ` WHERE name ILIKE $${params.length}`;
  }
  if (sortBy) {
    const dir = order === 'desc' ? 'DESC' : 'ASC';
    if (['name','address'].includes(sortBy)) {
      sql += ` ORDER BY ${sortBy} ${dir}`;
    }
  }
  try {
    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// Get details for a single store (including avg rating)
exports.getStore = async (req, res) => {
  const storeId = req.params.id;
  try {
    const storeRes = await pool.query('SELECT id, name, address FROM stores WHERE id=$1', [storeId]);
    if (storeRes.rowCount === 0) return res.status(404).json({ message: 'Store not found' });
    const store = storeRes.rows[0];
    const avgRes = await pool.query('SELECT AVG(rating)::numeric(10,2) AS avg_rating FROM ratings WHERE store_id=$1', [storeId]);
    store.avg_rating = avgRes.rows[0].avg_rating || 0;
    res.json(store);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
