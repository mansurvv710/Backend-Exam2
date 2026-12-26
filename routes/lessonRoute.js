const express = require("express");
const router = express.Router();
const lessonController = require("../controller/lessonController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Lessons
 *   description: Lesson management
 */

/**
 * @swagger
 * /api/lessons:
 *   post:
 *     tags: [Lessons]
 *     summary: Create a new lesson
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [offering_id, lesson_date, topic, lesson_type]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *                 nullable: true
 *               lesson_date:
 *                 type: string
 *                 format: date
 *               topic:
 *                 type: string
 *               lesson_type:
 *                 type: string
 *     responses:
 *       201:
 *         description: Lesson created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/lessons", authenticate, authorize("admin", "teacher"), lessonController.createLesson);

/**
 * @swagger
 * /api/lessons:
 *   get:
 *     tags: [Lessons]
 *     summary: Get all lessons
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of lessons
 *       500:
 *         description: Server error
 */
router.get("/lessons", lessonController.getLessons);

/**
 * @swagger
 * /api/lessons/search:
 *   get:
 *     tags: [Lessons]
 *     summary: Search lessons
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by topic, lesson_type
 *     responses:
 *       200:
 *         description: Matching lessons
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/lessons/search", lessonController.searchLessons);

/**
 * @swagger
 * /api/lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Get a lesson by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Lesson details
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.get("/lessons/:id", lessonController.getLessonById);

/**
 * @swagger
 * /api/lessons/{id}:
 *   put:
 *     tags: [Lessons]
 *     summary: Update a lesson by ID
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
 *             required: [offering_id, lesson_date, topic, lesson_type]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *                 nullable: true
 *               lesson_date:
 *                 type: string
 *                 format: date
 *               topic:
 *                 type: string
 *               lesson_type:
 *                 type: string
 *     responses:
 *       200:
 *         description: Lesson updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.put("/lessons/:id", authenticate, authorize("admin", "teacher"), lessonController.updateLesson);

/**
 * @swagger
 * /api/lessons/{id}:
 *   delete:
 *     tags: [Lessons]
 *     summary: Delete a lesson by ID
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
 *         description: Lesson deleted
 *       404:
 *         description: Lesson not found
 *       500:
 *         description: Server error
 */
router.delete("/lessons/:id", authenticate, authorize("admin"), lessonController.deleteLesson);

module.exports = router;
