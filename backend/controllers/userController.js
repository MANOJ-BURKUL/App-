// controllers/userController.js
const pool = require('../config/db');
const bcrypt = require('bcrypt');

// Update password – any authenticated user
exports.updatePassword = async (req, res) => {
  const userId = req.user.id;
  const { oldPassword, newPassword } = req.body;
  if (!oldPassword || !newPassword)
    return res.status(400).json({ message: 'Missing fields' });
  if (newPassword.length < 8 || newPassword.length > 16 || !/[A-Z]/.test(newPassword) || !/[^A-Za-z0-9]/.test(newPassword))
    return res.status(400).json({ message: 'New password does not meet complexity' });
  try {
    // Verify old password
    const result = await pool.query('SELECT password_hash FROM users WHERE id=$1', [userId]);
    const user = result.rows[0];
    const match = await bcrypt.compare(oldPassword, user.password_hash);
    if (!match) return res.status(400).json({ message: 'Old password incorrect' });
    const newHash = await bcrypt.hash(newPassword, 10);
    await pool.query('UPDATE users SET password_hash=$1 WHERE id=$2', [newHash, userId]);
    res.json({ message: 'Password updated' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
