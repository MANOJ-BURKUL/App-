const express = require('express');
const router = express.Router();
const ratingController = require('../controllers/ratingController');
const { verifyToken } = require('../middleware/auth');

// Add rating to a store
router.post('/:storeId', verifyToken, ratingController.addRating);

// Update rating for a store
router.put('/:storeId/:ratingId', verifyToken, ratingController.updateRating);

// Get all ratings for a store
router.get('/:storeId', ratingController.getRatingsForStore);

module.exports = router;
