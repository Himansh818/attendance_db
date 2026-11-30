const healthService = require('../services/health.service');

const checkHealth = async (req, res) => {
  try {
    const time = await healthService.getDbTime();
    res.json({ status: 'ok', time });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ status: 'error', message: 'Database error' });
  }
};

module.exports = { checkHealth };