const jwt = require('jsonwebtoken');
exports.generateToken = (user) => jwt.sign(user, process.env.JWT_SECRET, { expiresIn: '1d' });
