const express = require("express");
const router = express.Router();
const studentParentController = require("../controller/student_parentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Student parents
 *   description: Student parent management
 */

/**
 * @swagger
 * /api/student-parents:
 *   post:
 *     tags: [Student parents]
 *     summary: Create a new student parent
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, parent_id, relation]
 *             properties:
 *               student_id:
 *                 type: integer
 *               parent_id:
 *                 type: integer
 *               relation:
 *                 type: string
 *     responses:
 *       201:
 *         description: Student parent created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/student-parents", authenticate, authorize("admin", "teacher"), studentParentController.createStudentParent);

/**
 * @swagger
 * /api/student-parents:
 *   get:
 *     tags: [Student parents]
 *     summary: Get all student parents
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of student parents
 *       500:
 *         description: Server error
 */
router.get("/student-parents", studentParentController.getStudentParents);

/**
 * @swagger
 * /api/student-parents/search:
 *   get:
 *     tags: [Student parents]
 *     summary: Search student parents
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by relation
 *     responses:
 *       200:
 *         description: Matching student parents
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/student-parents/search", studentParentController.searchStudentParents);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   get:
 *     tags: [Student parents]
 *     summary: Get a student parent by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student parent details
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.get("/student-parents/:id", studentParentController.getStudentParentById);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   put:
 *     tags: [Student parents]
 *     summary: Update a student parent by ID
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
 *             required: [student_id, parent_id, relation]
 *             properties:
 *               student_id:
 *                 type: integer
 *               parent_id:
 *                 type: integer
 *               relation:
 *                 type: string
 *     responses:
 *       200:
 *         description: Student parent updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.put("/student-parents/:id", authenticate, authorize("admin", "teacher"), studentParentController.updateStudentParent);

/**
 * @swagger
 * /api/student-parents/{id}:
 *   delete:
 *     tags: [Student parents]
 *     summary: Delete a student parent by ID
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
 *         description: Student parent deleted
 *       404:
 *         description: Student parent not found
 *       500:
 *         description: Server error
 */
router.delete("/student-parents/:id", authenticate, authorize("admin"), studentParentController.deleteStudentParent);

module.exports = router;
