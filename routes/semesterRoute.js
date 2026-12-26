const express = require("express");
const router = express.Router();
const semesterController = require("../controller/semesterController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Semesters
 *   description: Semester management
 */

/**
 * @swagger
 * /api/semesters:
 *   post:
 *     tags: [Semesters]
 *     summary: Create a new semester
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, start_date, end_date]
 *             properties:
 *               name:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               end_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Semester created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/semesters", authenticate, authorize("admin", "teacher"), semesterController.createSemester);

/**
 * @swagger
 * /api/semesters:
 *   get:
 *     tags: [Semesters]
 *     summary: Get all semesters
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of semesters
 *       500:
 *         description: Server error
 */
router.get("/semesters", semesterController.getSemesters);

/**
 * @swagger
 * /api/semesters/search:
 *   get:
 *     tags: [Semesters]
 *     summary: Search semesters
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name
 *     responses:
 *       200:
 *         description: Matching semesters
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/semesters/search", semesterController.searchSemesters);

/**
 * @swagger
 * /api/semesters/{id}:
 *   get:
 *     tags: [Semesters]
 *     summary: Get a semester by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Semester details
 *       404:
 *         description: Semester not found
 *       500:
 *         description: Server error
 */
router.get("/semesters/:id", semesterController.getSemesterById);

/**
 * @swagger
 * /api/semesters/{id}:
 *   put:
 *     tags: [Semesters]
 *     summary: Update a semester by ID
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
 *             required: [name, start_date, end_date]
 *             properties:
 *               name:
 *                 type: string
 *               start_date:
 *                 type: string
 *                 format: date
 *               end_date:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Semester updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Semester not found
 *       500:
 *         description: Server error
 */
router.put("/semesters/:id", authenticate, authorize("admin", "teacher"), semesterController.updateSemester);

/**
 * @swagger
 * /api/semesters/{id}:
 *   delete:
 *     tags: [Semesters]
 *     summary: Delete a semester by ID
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
 *         description: Semester deleted
 *       404:
 *         description: Semester not found
 *       500:
 *         description: Server error
 */
router.delete("/semesters/:id", authenticate, authorize("admin"), semesterController.deleteSemester);

module.exports = router;
