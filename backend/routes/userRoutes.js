// routes/userRoutes.js
const express = require('express');
const { verifyToken } = require('../middleware/auth');
const { updatePassword } = require('../controllers/userController');
const router = express.Router();
router.put('/password', verifyToken, updatePassword);
module.exports = router;
