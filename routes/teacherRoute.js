const express = require("express");
const router = express.Router();
const teacherController = require("../controller/teacherController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Teachers
 *   description: Teacher management
 */

/**
 * @swagger
 * /api/teachers:
 *   post:
 *     tags: [Teachers]
 *     summary: Create a new teacher
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [department_id, first_name, last_name, email, hire_date, salary]
 *             properties:
 *               department_id:
 *                 type: integer
 *               supervisor_id:
 *                 type: integer
 *                 nullable: true
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               academic_degree:
 *                 type: string
 *                 nullable: true
 *               email:
 *                 type: string
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *               hire_date:
 *                 type: string
 *                 format: date
 *               salary:
 *                 type: number
 *     responses:
 *       201:
 *         description: Teacher created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/teachers", authenticate, authorize("admin", "teacher"), teacherController.createTeacher);

/**
 * @swagger
 * /api/teachers:
 *   get:
 *     tags: [Teachers]
 *     summary: Get all teachers
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of teachers
 *       500:
 *         description: Server error
 */
router.get("/teachers", teacherController.getTeachers);

/**
 * @swagger
 * /api/teachers/search:
 *   get:
 *     tags: [Teachers]
 *     summary: Search teachers
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by first_name, last_name, academic_degree, email, phone_number
 *     responses:
 *       200:
 *         description: Matching teachers
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/teachers/search", teacherController.searchTeachers);

/**
 * @swagger
 * /api/teachers/{id}:
 *   get:
 *     tags: [Teachers]
 *     summary: Get a teacher by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Teacher details
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
router.get("/teachers/:id", teacherController.getTeacherById);

/**
 * @swagger
 * /api/teachers/{id}:
 *   put:
 *     tags: [Teachers]
 *     summary: Update a teacher by ID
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
 *             required: [department_id, first_name, last_name, email, hire_date, salary]
 *             properties:
 *               department_id:
 *                 type: integer
 *               supervisor_id:
 *                 type: integer
 *                 nullable: true
 *               first_name:
 *                 type: string
 *               last_name:
 *                 type: string
 *               academic_degree:
 *                 type: string
 *                 nullable: true
 *               email:
 *                 type: string
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *               hire_date:
 *                 type: string
 *                 format: date
 *               salary:
 *                 type: number
 *     responses:
 *       200:
 *         description: Teacher updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
router.put("/teachers/:id", authenticate, authorize("admin", "teacher"), teacherController.updateTeacher);

/**
 * @swagger
 * /api/teachers/{id}:
 *   delete:
 *     tags: [Teachers]
 *     summary: Delete a teacher by ID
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
 *         description: Teacher deleted
 *       404:
 *         description: Teacher not found
 *       500:
 *         description: Server error
 */
router.delete("/teachers/:id", authenticate, authorize("admin"), teacherController.deleteTeacher);

module.exports = router;
