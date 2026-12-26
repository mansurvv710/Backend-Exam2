const express = require("express");
const router = express.Router();
const assignmentController = require("../controller/assignmentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Assignments
 *   description: Assignment management
 */

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     tags: [Assignments]
 *     summary: Create a new assignment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [offering_id, title, deadline, max_score]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *                 nullable: true
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Assignment created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/assignments", authenticate, authorize("admin", "teacher"), assignmentController.createAssignment);

/**
 * @swagger
 * /api/assignments:
 *   get:
 *     tags: [Assignments]
 *     summary: Get all assignments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of assignments
 *       500:
 *         description: Server error
 */
router.get("/assignments", assignmentController.getAssignments);

/**
 * @swagger
 * /api/assignments/search:
 *   get:
 *     tags: [Assignments]
 *     summary: Search assignments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by title, description
 *     responses:
 *       200:
 *         description: Matching assignments
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/assignments/search", assignmentController.searchAssignments);

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     tags: [Assignments]
 *     summary: Get a assignment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Assignment details
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.get("/assignments/:id", assignmentController.getAssignmentById);

/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     tags: [Assignments]
 *     summary: Update a assignment by ID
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
 *             required: [offering_id, title, deadline, max_score]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               title:
 *                 type: string
 *               description:
 *                 type: string
 *                 nullable: true
 *               deadline:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Assignment updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.put("/assignments/:id", authenticate, authorize("admin", "teacher"), assignmentController.updateAssignment);

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     tags: [Assignments]
 *     summary: Delete a assignment by ID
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
 *         description: Assignment deleted
 *       404:
 *         description: Assignment not found
 *       500:
 *         description: Server error
 */
router.delete("/assignments/:id", authenticate, authorize("admin"), assignmentController.deleteAssignment);

module.exports = router;
