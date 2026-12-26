const express = require("express");
const router = express.Router();
const { rateLimit } = require("express-rate-limit");
const authController = require("../controller/authController");
const { authenticate, optionalAuthenticate } = require("../middleware/authMiddleware");

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: true,
    legacyHeaders: false,
    message: "Too many authentication attempts, please try again later"
});

/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication management
 */

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user (the first registered user becomes admin; an admin token may assign a role)
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *                 minLength: 8
 *                 description: At least 8 characters including uppercase, lowercase and a number
 *               role:
 *                 type: string
 *                 enum: [admin, teacher, student]
 *                 description: Honored only when an admin bearer token is provided
 *     responses:
 *       201:
 *         description: User registered with JWT token
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Invalid or expired token (when a bearer token is provided)
 *       409:
 *         description: Email already registered
 *       429:
 *         description: Too many authentication attempts
 *       500:
 *         description: Server error
 */
router.post("/auth/register", authLimiter, optionalAuthenticate, authController.registerUser);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login and receive a JWT token
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Invalid input
 *       401:
 *         description: Invalid email or password
 *       429:
 *         description: Too many authentication attempts
 *       500:
 *         description: Server error
 */
router.post("/auth/login", authLimiter, authController.loginUser);

/**
 * @swagger
 * /api/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get the currently authenticated user
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Current user
 *       401:
 *         description: Authentication required
 *       500:
 *         description: Server error
 */
router.get("/auth/me", authenticate, authController.getMe);

module.exports = router;
