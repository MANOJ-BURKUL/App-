// dbTest.js
const pool = require('./config/db');

async function testConnection() {
  try {
    const [rows] = await pool.query("SELECT NOW() AS now");
    console.log("✅ Database connection successful!");
    console.log("Server time from DB:", rows[0].now);
    process.exit(0);
  } catch (err) {
    console.error("❌ Database connection failed!");
    console.error(err.message);
    process.exit(1);
  }
}

testConnection();
