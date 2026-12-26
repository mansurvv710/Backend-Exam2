const express = require("express");
const router = express.Router();
const examResultController = require("../controller/exam_resultController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Exam results
 *   description: Exam result management
 */

/**
 * @swagger
 * /api/exam-results:
 *   post:
 *     tags: [Exam results]
 *     summary: Create a new exam result
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [exam_id, student_id, score, is_retake]
 *             properties:
 *               exam_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               score:
 *                 type: integer
 *               is_retake:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Exam result created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/exam-results", authenticate, authorize("admin", "teacher"), examResultController.createExamResult);

/**
 * @swagger
 * /api/exam-results:
 *   get:
 *     tags: [Exam results]
 *     summary: Get all exam results
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of exam results
 *       500:
 *         description: Server error
 */
router.get("/exam-results", examResultController.getExamResults);

/**
 * @swagger
 * /api/exam-results/search:
 *   get:
 *     tags: [Exam results]
 *     summary: Search exam results
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, exam_id, student_id, score, is_retake
 *     responses:
 *       200:
 *         description: Matching exam results
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/exam-results/search", examResultController.searchExamResults);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   get:
 *     tags: [Exam results]
 *     summary: Get a exam result by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Exam result details
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.get("/exam-results/:id", examResultController.getExamResultById);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   put:
 *     tags: [Exam results]
 *     summary: Update a exam result by ID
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
 *             required: [exam_id, student_id, score, is_retake]
 *             properties:
 *               exam_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               score:
 *                 type: integer
 *               is_retake:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Exam result updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.put("/exam-results/:id", authenticate, authorize("admin", "teacher"), examResultController.updateExamResult);

/**
 * @swagger
 * /api/exam-results/{id}:
 *   delete:
 *     tags: [Exam results]
 *     summary: Delete a exam result by ID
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
 *         description: Exam result deleted
 *       404:
 *         description: Exam result not found
 *       500:
 *         description: Server error
 */
router.delete("/exam-results/:id", authenticate, authorize("admin"), examResultController.deleteExamResult);

module.exports = router;
