const { Pool } = require("pg");
require("dotenv").config();

// create a connection pool to Postgres
const pool = new Pool({
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_DATABASE
});

// log any unexpected errors on idle clients
pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
});

module.exports = pool;