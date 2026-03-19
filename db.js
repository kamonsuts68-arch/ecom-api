const mysql = require('mysql2/promise');
require('dotenv').config();


const result = require('dotenv').config();
if (result.error) {
  console.log("❌ Dotenv Error:", result.error);
}

console.log("All Env Keys:", Object.keys(process.env).filter(key => key.startsWith('DB_')));
console.log("Checking DB User:", process.env.DB_USERNAME); // ✅ ถูก ต้องมี NAME ต่อท้าย

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  ssl: process.env.DB_SSL === 'true'
    ? { rejectUnauthorized: true }
    : false,
  waitForConnections: true,
  connectionLimit: 10
});

module.exports = pool;