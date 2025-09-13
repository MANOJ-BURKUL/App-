// controllers/adminController.js
const pool = require('../config/db');
const bcrypt = require('bcrypt');

// Create a new user (any role) – Admin only
exports.createUser = async (req, res) => {
  const { name, email, password, role } = req.body;
  if (!name || !email || !password || !role)
    return res.status(400).json({ message: 'Missing fields' });
  if (!['admin','owner','user'].includes(role))
    return res.status(400).json({ message: 'Invalid role' });
  if (name.length < 20 || name.length > 60)
    return res.status(400).json({ message: 'Name must be 20-60 chars' });
  if (password.length < 8 || password.length > 16 || !/[A-Z]/.test(password) || !/[^A-Za-z0-9]/.test(password))
    return res.status(400).json({ message: 'Password does not meet complexity' });
  try {
    const { rowCount } = await pool.query('SELECT 1 FROM users WHERE email=$1', [email]);
    if (rowCount > 0) return res.status(400).json({ message: 'Email already in use' });
    const hash = await bcrypt.hash(password, 10);
    await pool.query(
      'INSERT INTO users (name, email, password_hash, role) VALUES ($1, $2, $3, $4)',
      [name, email, hash, role]
    );
    res.status(201).json({ message: 'User created' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// Create a new store – Admin only
exports.createStore = async (req, res) => {
  const { name, address, ownerId } = req.body;
  if (!name || !address || !ownerId)
    return res.status(400).json({ message: 'Missing fields' });
  if (name.length < 20 || name.length > 60)
    return res.status(400).json({ message: 'Name must be 20-60 chars' });
  if (address.length > 400)
    return res.status(400).json({ message: 'Address too long' });
  try {
    // Verify owner exists and is store owner
    const ownerRes = await pool.query('SELECT role FROM users WHERE id=$1', [ownerId]);
    if (ownerRes.rowCount === 0 || ownerRes.rows[0].role !== 'owner')
      return res.status(400).json({ message: 'Invalid store owner ID' });
    await pool.query(
      'INSERT INTO stores (name, address, owner_id) VALUES ($1, $2, $3)',
      [name, address, ownerId]
    );
    res.status(201).json({ message: 'Store created' });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// Dashboard stats – Admin only
exports.getStats = async (req, res) => {
  try {
    const userCountRes = await pool.query('SELECT COUNT(*) FROM users');
    const storeCountRes = await pool.query('SELECT COUNT(*) FROM stores');
    const ratingCountRes = await pool.query('SELECT COUNT(*) FROM ratings');
    res.json({
      users: parseInt(userCountRes.rows[0].count),
      stores: parseInt(storeCountRes.rows[0].count),
      ratings: parseInt(ratingCountRes.rows[0].count)
    });
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};

// List users (with optional role filter and sorting) – Admin only
exports.listUsers = async (req, res) => {
  const { role, sortBy, order } = req.query; // e.g. role=owner, sortBy=name, order=asc
  let sql = 'SELECT id, name, email, role FROM users';
  const params = [];
  if (role) {
    params.push(role);
    sql += ` WHERE role = $${params.length}`;
  }
  if (sortBy) {
    const dir = order === 'desc' ? 'DESC' : 'ASC';
    if (['name','email','role'].includes(sortBy)) {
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

// List stores (with optional search/sorting) – Admin only
exports.listStores = async (req, res) => {
  const { search, sortBy, order } = req.query;
  let sql = 'SELECT stores.id, stores.name, stores.address, users.name AS owner_name FROM stores JOIN users ON stores.owner_id = users.id';
  const params = [];
  if (search) {
    params.push(`%${search}%`);
    sql += ` WHERE stores.name ILIKE $${params.length}`;
  }
  if (sortBy) {
    const dir = order === 'desc' ? 'DESC' : 'ASC';
    if (['name','address'].includes(sortBy)) {
      sql += ` ORDER BY stores.${sortBy} ${dir}`;
    } else if (sortBy === 'owner_name') {
      sql += ` ORDER BY users.name ${dir}`;
    }
  }
  try {
    const result = await pool.query(sql, params);
    res.json(result.rows);
  } catch(err) {
    res.status(500).json({ message: err.message });
  }
};
