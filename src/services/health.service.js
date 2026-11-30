const db = require('../config/db');

const getDbTime = async () => {
  const result = await db.query('SELECT NOW()');
  return result.rows[0].now;
};

module.exports = { getDbTime };