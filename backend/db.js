import mysql from "mysql2";

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",           // leave empty unless you set a root password
  database: "rattingapp",
  port: 3306,             // XAMPP default
  connectTimeout: 10000
});

connection.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed: " + err.message);
  } else {
    console.log("✅ Connected to MySQL database");
  }
});

export default connection;
