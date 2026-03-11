const pool = require("../config/db");

// find user by email
const findUserByEmail = async (email) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE email=$1",
    [email]
  );
  return result.rows[0];
};

// find user by primary key id
const findUserById = async (id) => {
  const result = await pool.query(
    "SELECT * FROM users WHERE user_id=$1",
    [id]
  );
  return result.rows[0];
};

// create new user
const createUser = async (name, email, password) => {
  const result = await pool.query(
    "INSERT INTO users(name,email,password) VALUES($1,$2,$3) RETURNING *",
    [name, email, password]
  );
  return result.rows[0];
};

// update user details
const updateUser = async (id, name, email) => {
  const result = await pool.query(
    "UPDATE users SET name=$1, email=$2 WHERE user_id=$3 RETURNING *",
    [name, email, id]
  );
  return result.rows[0];
};

module.exports = { findUserByEmail, findUserById, createUser, updateUser };