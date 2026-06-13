const jwt = require('jsonwebtoken');

/**
 * Generates a signed JWT containing the user's id.
 * @param {string} id - MongoDB user _id
 * @param {boolean} rememberMe - if true, issues a longer-lived token
 * @returns {string} signed JWT
 */
const generateToken = (id, rememberMe = false) => {
  const expiresIn = rememberMe
    ? process.env.JWT_REMEMBER_EXPIRES_IN || '30d'
    : process.env.JWT_EXPIRES_IN || '7d';

  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn });
};

module.exports = generateToken;
