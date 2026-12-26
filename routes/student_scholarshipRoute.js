const express = require("express");
const router = express.Router();
const studentScholarshipController = require("../controller/student_scholarshipController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Student scholarships
 *   description: Student scholarship management
 */

/**
 * @swagger
 * /api/student-scholarships:
 *   post:
 *     tags: [Student scholarships]
 *     summary: Create a new student scholarship
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, scholarship_id, semester_id, awarded_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               scholarship_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               awarded_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       201:
 *         description: Student scholarship created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/student-scholarships", authenticate, authorize("admin", "teacher"), studentScholarshipController.createStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships:
 *   get:
 *     tags: [Student scholarships]
 *     summary: Get all student scholarships
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of student scholarships
 *       500:
 *         description: Server error
 */
router.get("/student-scholarships", studentScholarshipController.getStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/search:
 *   get:
 *     tags: [Student scholarships]
 *     summary: Search student scholarships
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, student_id, scholarship_id, semester_id, awarded_at
 *     responses:
 *       200:
 *         description: Matching student scholarships
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/student-scholarships/search", studentScholarshipController.searchStudentScholarships);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   get:
 *     tags: [Student scholarships]
 *     summary: Get a student scholarship by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student scholarship details
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.get("/student-scholarships/:id", studentScholarshipController.getStudentScholarshipById);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   put:
 *     tags: [Student scholarships]
 *     summary: Update a student scholarship by ID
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
 *             required: [student_id, scholarship_id, semester_id, awarded_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               scholarship_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               awarded_at:
 *                 type: string
 *                 format: date
 *     responses:
 *       200:
 *         description: Student scholarship updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.put("/student-scholarships/:id", authenticate, authorize("admin", "teacher"), studentScholarshipController.updateStudentScholarship);

/**
 * @swagger
 * /api/student-scholarships/{id}:
 *   delete:
 *     tags: [Student scholarships]
 *     summary: Delete a student scholarship by ID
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
 *         description: Student scholarship deleted
 *       404:
 *         description: Student scholarship not found
 *       500:
 *         description: Server error
 */
router.delete("/student-scholarships/:id", authenticate, authorize("admin"), studentScholarshipController.deleteStudentScholarship);

module.exports = router;
