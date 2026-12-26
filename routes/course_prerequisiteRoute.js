const express = require("express");
const router = express.Router();
const coursePrerequisiteController = require("../controller/course_prerequisiteController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Course prerequisites
 *   description: Course prerequisite management
 */

/**
 * @swagger
 * /api/course-prerequisites:
 *   post:
 *     tags: [Course prerequisites]
 *     summary: Create a new course prerequisite
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [course_id, prerequisite_id]
 *             properties:
 *               course_id:
 *                 type: integer
 *               prerequisite_id:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Course prerequisite created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/course-prerequisites", authenticate, authorize("admin", "teacher"), coursePrerequisiteController.createCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites:
 *   get:
 *     tags: [Course prerequisites]
 *     summary: Get all course prerequisites
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of course prerequisites
 *       500:
 *         description: Server error
 */
router.get("/course-prerequisites", coursePrerequisiteController.getCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/search:
 *   get:
 *     tags: [Course prerequisites]
 *     summary: Search course prerequisites
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, course_id, prerequisite_id
 *     responses:
 *       200:
 *         description: Matching course prerequisites
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/course-prerequisites/search", coursePrerequisiteController.searchCoursePrerequisites);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   get:
 *     tags: [Course prerequisites]
 *     summary: Get a course prerequisite by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course prerequisite details
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.get("/course-prerequisites/:id", coursePrerequisiteController.getCoursePrerequisiteById);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   put:
 *     tags: [Course prerequisites]
 *     summary: Update a course prerequisite by ID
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
 *             required: [course_id, prerequisite_id]
 *             properties:
 *               course_id:
 *                 type: integer
 *               prerequisite_id:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Course prerequisite updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.put("/course-prerequisites/:id", authenticate, authorize("admin", "teacher"), coursePrerequisiteController.updateCoursePrerequisite);

/**
 * @swagger
 * /api/course-prerequisites/{id}:
 *   delete:
 *     tags: [Course prerequisites]
 *     summary: Delete a course prerequisite by ID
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
 *         description: Course prerequisite deleted
 *       404:
 *         description: Course prerequisite not found
 *       500:
 *         description: Server error
 */
router.delete("/course-prerequisites/:id", authenticate, authorize("admin"), coursePrerequisiteController.deleteCoursePrerequisite);

module.exports = router;
