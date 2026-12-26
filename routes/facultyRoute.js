const express = require("express");
const router = express.Router();
const facultyController = require("../controller/facultyController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Faculties
 *   description: Faculty management
 */

/**
 * @swagger
 * /api/faculties:
 *   post:
 *     tags: [Faculties]
 *     summary: Create a new faculty
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *               dean_name:
 *                 type: string
 *                 nullable: true
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *               founded_year:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Faculty created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/faculties", authenticate, authorize("admin", "teacher"), facultyController.createFaculty);

/**
 * @swagger
 * /api/faculties:
 *   get:
 *     tags: [Faculties]
 *     summary: Get all faculties
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of faculties
 *       500:
 *         description: Server error
 */
router.get("/faculties", facultyController.getFaculties);

/**
 * @swagger
 * /api/faculties/search:
 *   get:
 *     tags: [Faculties]
 *     summary: Search faculties
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name, dean_name, phone_number
 *     responses:
 *       200:
 *         description: Matching faculties
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/faculties/search", facultyController.searchFaculties);

/**
 * @swagger
 * /api/faculties/{id}:
 *   get:
 *     tags: [Faculties]
 *     summary: Get a faculty by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Faculty details
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.get("/faculties/:id", facultyController.getFacultyById);

/**
 * @swagger
 * /api/faculties/{id}:
 *   put:
 *     tags: [Faculties]
 *     summary: Update a faculty by ID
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
 *             required: [name]
 *             properties:
 *               name:
 *                 type: string
 *               dean_name:
 *                 type: string
 *                 nullable: true
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *               founded_year:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Faculty updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.put("/faculties/:id", authenticate, authorize("admin", "teacher"), facultyController.updateFaculty);

/**
 * @swagger
 * /api/faculties/{id}:
 *   delete:
 *     tags: [Faculties]
 *     summary: Delete a faculty by ID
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
 *         description: Faculty deleted
 *       404:
 *         description: Faculty not found
 *       500:
 *         description: Server error
 */
router.delete("/faculties/:id", authenticate, authorize("admin"), facultyController.deleteFaculty);

module.exports = router;
