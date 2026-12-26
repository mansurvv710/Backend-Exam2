const express = require("express");
const router = express.Router();
const enrollmentController = require("../controller/enrollmentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Enrollments
 *   description: Enrollment management
 */

/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     tags: [Enrollments]
 *     summary: Create a new enrollment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, offering_id, enrolled_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               offering_id:
 *                 type: integer
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *               final_grade:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Enrollment created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/enrollments", authenticate, authorize("admin", "teacher"), enrollmentController.createEnrollment);

/**
 * @swagger
 * /api/enrollments:
 *   get:
 *     tags: [Enrollments]
 *     summary: Get all enrollments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of enrollments
 *       500:
 *         description: Server error
 */
router.get("/enrollments", enrollmentController.getEnrollments);

/**
 * @swagger
 * /api/enrollments/search:
 *   get:
 *     tags: [Enrollments]
 *     summary: Search enrollments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, student_id, offering_id, enrolled_at, final_grade
 *     responses:
 *       200:
 *         description: Matching enrollments
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/enrollments/search", enrollmentController.searchEnrollments);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   get:
 *     tags: [Enrollments]
 *     summary: Get a enrollment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Enrollment details
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.get("/enrollments/:id", enrollmentController.getEnrollmentById);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   put:
 *     tags: [Enrollments]
 *     summary: Update a enrollment by ID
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
 *             required: [student_id, offering_id, enrolled_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               offering_id:
 *                 type: integer
 *               enrolled_at:
 *                 type: string
 *                 format: date-time
 *               final_grade:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Enrollment updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.put("/enrollments/:id", authenticate, authorize("admin", "teacher"), enrollmentController.updateEnrollment);

/**
 * @swagger
 * /api/enrollments/{id}:
 *   delete:
 *     tags: [Enrollments]
 *     summary: Delete a enrollment by ID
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
 *         description: Enrollment deleted
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
router.delete("/enrollments/:id", authenticate, authorize("admin"), enrollmentController.deleteEnrollment);

module.exports = router;
