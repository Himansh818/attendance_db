const bcrypt = require('bcryptjs');
const db = require('../config/db');

const registerOwner = async ({ name, email, password }) => {
  const hash = await bcrypt.hash(password, 10);
  const result = await db.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, 'owner')
     RETURNING id, name, email, role`,
    [name, email.toLowerCase(), hash]
  );
  return result.rows[0];
};

module.exports = { registerOwner };