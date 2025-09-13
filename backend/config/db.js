const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "127.0.0.1",   // safer than 'localhost'
  user: "root",        // MySQL username
  password: "",        // XAMPP default has no password
  database: "rattingapp",
  port: 3307,          // ✅ correct port from your config
  connectTimeout: 10000
});

connection.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed: " + err.message);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

module.exports = connection;
