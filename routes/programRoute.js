const express = require("express");
const router = express.Router();
const programController = require("../controller/programController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Programs
 *   description: Program management
 */

/**
 * @swagger
 * /api/programs:
 *   post:
 *     tags: [Programs]
 *     summary: Create a new program
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [department_id, name, degree_level, duration_years, yearly_fee]
 *             properties:
 *               department_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               degree_level:
 *                 type: string
 *               duration_years:
 *                 type: integer
 *               yearly_fee:
 *                 type: number
 *     responses:
 *       201:
 *         description: Program created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/programs", authenticate, authorize("admin", "teacher"), programController.createProgram);

/**
 * @swagger
 * /api/programs:
 *   get:
 *     tags: [Programs]
 *     summary: Get all programs
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of programs
 *       500:
 *         description: Server error
 */
router.get("/programs", programController.getPrograms);

/**
 * @swagger
 * /api/programs/search:
 *   get:
 *     tags: [Programs]
 *     summary: Search programs
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name, degree_level
 *     responses:
 *       200:
 *         description: Matching programs
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/programs/search", programController.searchPrograms);

/**
 * @swagger
 * /api/programs/{id}:
 *   get:
 *     tags: [Programs]
 *     summary: Get a program by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Program details
 *       404:
 *         description: Program not found
 *       500:
 *         description: Server error
 */
router.get("/programs/:id", programController.getProgramById);

/**
 * @swagger
 * /api/programs/{id}:
 *   put:
 *     tags: [Programs]
 *     summary: Update a program by ID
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
 *             required: [department_id, name, degree_level, duration_years, yearly_fee]
 *             properties:
 *               department_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               degree_level:
 *                 type: string
 *               duration_years:
 *                 type: integer
 *               yearly_fee:
 *                 type: number
 *     responses:
 *       200:
 *         description: Program updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Program not found
 *       500:
 *         description: Server error
 */
router.put("/programs/:id", authenticate, authorize("admin", "teacher"), programController.updateProgram);

/**
 * @swagger
 * /api/programs/{id}:
 *   delete:
 *     tags: [Programs]
 *     summary: Delete a program by ID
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
 *         description: Program deleted
 *       404:
 *         description: Program not found
 *       500:
 *         description: Server error
 */
router.delete("/programs/:id", authenticate, authorize("admin"), programController.deleteProgram);

module.exports = router;
