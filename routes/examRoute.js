const express = require("express");
const router = express.Router();
const examController = require("../controller/examController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Exams
 *   description: Exam management
 */

/**
 * @swagger
 * /api/exams:
 *   post:
 *     tags: [Exams]
 *     summary: Create a new exam
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [offering_id, room_id, exam_type, exam_date, max_score]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               exam_type:
 *                 type: string
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Exam created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/exams", authenticate, authorize("admin", "teacher"), examController.createExam);

/**
 * @swagger
 * /api/exams:
 *   get:
 *     tags: [Exams]
 *     summary: Get all exams
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of exams
 *       500:
 *         description: Server error
 */
router.get("/exams", examController.getExams);

/**
 * @swagger
 * /api/exams/search:
 *   get:
 *     tags: [Exams]
 *     summary: Search exams
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by exam_type
 *     responses:
 *       200:
 *         description: Matching exams
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/exams/search", examController.searchExams);

/**
 * @swagger
 * /api/exams/{id}:
 *   get:
 *     tags: [Exams]
 *     summary: Get a exam by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam details
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.get("/exams/:id", examController.getExamById);

/**
 * @swagger
 * /api/exams/{id}:
 *   put:
 *     tags: [Exams]
 *     summary: Update a exam by ID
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
 *             required: [offering_id, room_id, exam_type, exam_date, max_score]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               exam_type:
 *                 type: string
 *               exam_date:
 *                 type: string
 *                 format: date-time
 *               max_score:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Exam updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.put("/exams/:id", authenticate, authorize("admin", "teacher"), examController.updateExam);

/**
 * @swagger
 * /api/exams/{id}:
 *   delete:
 *     tags: [Exams]
 *     summary: Delete a exam by ID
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
 *         description: Exam deleted
 *       404:
 *         description: Exam not found
 *       500:
 *         description: Server error
 */
router.delete("/exams/:id", authenticate, authorize("admin"), examController.deleteExam);

module.exports = router;
