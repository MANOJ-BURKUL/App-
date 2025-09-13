// routes/adminRoutes.js
const express = require('express');
const { verifyToken, isAdmin } = require('../middleware/auth');
const adminCtrl = require('../controllers/adminController');
const router = express.Router();
router.use(verifyToken, isAdmin);
router.post('/users', adminCtrl.createUser);
router.post('/stores', adminCtrl.createStore);
router.get('/stats', adminCtrl.getStats);
router.get('/users', adminCtrl.listUsers);
router.get('/stores', adminCtrl.listStores);
module.exports = router;
