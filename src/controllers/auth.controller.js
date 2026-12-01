const authService = require('../services/auth.service');

const register = async (req, res) => {
  const { name, email, password } = req.body || {};

  if (!name || !email || !password || password.length < 8) {
    return res.status(400).json({ message: 'Name, email aur 8+ akshar ka password chahiye' });
  }

  try {
    const user = await authService.registerOwner({ name, email, password });
    res.status(201).json(user);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Owner ya email pehle se hai' });
    }
    console.error(err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { register };