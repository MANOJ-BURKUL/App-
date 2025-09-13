// controllers/ratingController.js
const pool = require('../config/db');

// Submit a new rating (user only)
exports.addRating = async (req, res) => {
  const userId = req.user.id;
  const storeId = req.params.storeId;
  const { rating } = req.body;
  if (!rating || rating < 1 || rating > 5)
    return res.status(400).json({ message: 'Invalid rating value' });
  try {
    // Check if user already rated
    const exists = await pool.query(
      'SELECT id FROM ratings WHERE user_id=$1 AND store_id=$2',
      [userId, storeId]
    );
    if (exists.rowCount > 0) {
      return res.status(400).json({ message: 'Rating already exists; use PUT to update' });
    }
    await pool.query(
      'INSERT INTO ratings (user_id, store_id, rating, created_at) VALUES ($1, $2, $3, NOW())',
      [userId, storeId, rating]
    );
    res.status(201).json({ message: 'Rating submitted' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// Update existing rating (user only)
exports.updateRating = async (req, res) => {
  const userId = req.user.id;
  const storeId = req.params.storeId;
  const { rating } = req.body;
  if (!rating || rating < 1 || rating > 5)
    return res.status(400).json({ message: 'Invalid rating value' });
  try {
    const updateRes = await pool.query(
      'UPDATE ratings SET rating=$1, created_at=NOW() WHERE user_id=$2 AND store_id=$3',
      [rating, userId, storeId]
    );
    if (updateRes.rowCount === 0) {
      return res.status(404).json({ message: 'No existing rating to update' });
    }
    res.json({ message: 'Rating updated' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// Get ratings for all stores of this owner (store owner only)
exports.getOwnerRatings = async (req, res) => {
  const ownerId = req.user.id;
  try {
    // Find stores owned by this user
    const storesRes = await pool.query('SELECT id, name FROM stores WHERE owner_id=$1', [ownerId]);
    const stores = storesRes.rows;
    const result = [];
    for (let store of stores) {
      const ratingsRes = await pool.query(
        'SELECT users.name AS user_name, rating, created_at FROM ratings JOIN users ON ratings.user_id = users.id WHERE store_id=$1',
        [store.id]
      );
      const ratings = ratingsRes.rows;
      const avgRes = await pool.query(
        'SELECT AVG(rating)::numeric(10,2) AS avg_rating FROM ratings WHERE store_id=$1',
        [store.id]
      );
      result.push({
        storeId: store.id,
        storeName: store.name,
        averageRating: avgRes.rows[0].avg_rating || 0,
        ratings: ratings
      });
    }
    res.json(result);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
