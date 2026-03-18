const userModel = require('../models/user.models');
const jwt = require('jsonwebtoken');



async function authMiddleware(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({ message: 'Unauthorized: No token provided' });
    }

    try {
        const jwtSecret = process.env.jwt_secret || 'test_jwt_secret';
        const decoded = jwt.verify(token, jwtSecret);
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Unauthorized: Invalid token' });
    }

}
module.exports = {
    authMiddleware
}