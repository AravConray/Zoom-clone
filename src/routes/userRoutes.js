const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');
const authMiddleware = require('../middlewares/authMiddleware');

// GET all users (protected)
router.get('/', authMiddleware.verifyToken, UserController.getAll);

// GET user by ID (protected)
router.get('/:id', authMiddleware.verifyToken, UserController.getById);

// REGISTER new user (public)
router.post('/register', UserController.register);

// LOGIN user (public)
router.post('/login', UserController.login);

// UPDATE user (protected)
router.patch('/:id', authMiddleware.verifyToken, UserController.update);

// DELETE user (protected)
router.delete('/:id', authMiddleware.verifyToken, UserController.delete);

module.exports = router;