const express = require("express");
const router = express.Router();
const parentController = require("../controller/parentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Parents
 *   description: Parent management
 */

/**
 * @swagger
 * /api/parents:
 *   post:
 *     tags: [Parents]
 *     summary: Create a new parent
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number]
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               workplace:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Parent created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/parents", authenticate, authorize("admin", "teacher"), parentController.createParent);

/**
 * @swagger
 * /api/parents:
 *   get:
 *     tags: [Parents]
 *     summary: Get all parents
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of parents
 *       500:
 *         description: Server error
 */
router.get("/parents", parentController.getParents);

/**
 * @swagger
 * /api/parents/search:
 *   get:
 *     tags: [Parents]
 *     summary: Search parents
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by first_name, last_name, phone_number, workplace
 *     responses:
 *       200:
 *         description: Matching parents
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/parents/search", parentController.searchParents);

/**
 * @swagger
 * /api/parents/{id}:
 *   get:
 *     tags: [Parents]
 *     summary: Get a parent by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent details
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Server error
 */
router.get("/parents/:id", parentController.getParentById);

/**
 * @swagger
 * /api/parents/{id}:
 *   put:
 *     tags: [Parents]
 *     summary: Update a parent by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [first_name, last_name, phone_number]
 *             properties:
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *               workplace:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Parent updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Server error
 */
router.put("/parents/:id", authenticate, authorize("admin", "teacher"), parentController.updateParent);

/**
 * @swagger
 * /api/parents/{id}:
 *   delete:
 *     tags: [Parents]
 *     summary: Delete a parent by ID
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Parent deleted
 *       404:
 *         description: Parent not found
 *       500:
 *         description: Server error
 */
router.delete("/parents/:id", authenticate, authorize("admin"), parentController.deleteParent);

module.exports = router;
