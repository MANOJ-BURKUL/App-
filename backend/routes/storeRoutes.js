// routes/storeRoutes.js
const express = require('express');
const { verifyToken, isOwner } = require('../middleware/auth');
const storeCtrl = require('../controllers/storeController');
const ratingCtrl = require('../controllers/ratingController');
const router = express.Router();

// Public list/search (or could require login)
router.get('/', verifyToken, storeCtrl.listStores);
router.get('/:id', verifyToken, storeCtrl.getStore);

// Rating endpoints (authenticated users)
router.post('/:storeId/rating', verifyToken, ratingCtrl.addRating);
router.put('/:storeId/rating', verifyToken, ratingCtrl.updateRating);

// Owner-only: list ratings of own stores
router.get('/owner/ratings', verifyToken, isOwner, ratingCtrl.getOwnerRatings);

module.exports = router;
