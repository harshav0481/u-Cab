// utils/generateToken.js
// Generates a signed JWT token containing user id and role

const jwt = require('jsonwebtoken');

/**
 * @param {String} id - Mongo document _id
 * @param {String} role - 'user' | 'driver' | 'admin'
 * @returns {String} signed JWT
 */
const generateToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });
};

module.exports = generateToken;
