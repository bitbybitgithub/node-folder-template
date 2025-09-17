const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.DB_USER || "postgres", // your postgres username
  host: process.env.DB_HOST || "localhost",
  database: process.env.DB_NAME || "doc_care", // replace with your db name
  password: process.env.DB_PASSWORD || "postgres@2025",
  port: process.env.DB_PORT || 5432, // default PostgreSQL port
});

const postgresDB = async () => {
  try {
    const client = await pool.connect();
    console.log("✅ Connected to PostgreSQL!");
    client.release(); // release connection back to pool
  } catch (err) {
    console.error("❌ Error connecting to PostgreSQL:", err.message);
    process.exit(1);
  }
};

module.exports = { pool, postgresDB };
