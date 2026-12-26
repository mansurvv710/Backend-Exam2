const express = require("express");
const router = express.Router();
const courseController = require("../controller/courseController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Courses
 *   description: Course management
 */

/**
 * @swagger
 * /api/courses:
 *   post:
 *     tags: [Courses]
 *     summary: Create a new course
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [department_id, code, name, credits]
 *             properties:
 *               department_id:
 *                 type: integer
 *               code:
 *                 type: string
 *               name:
 *                 type: string
 *               credits:
 *                 type: integer
 *               description:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Course created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/courses", authenticate, authorize("admin", "teacher"), courseController.createCourse);

/**
 * @swagger
 * /api/courses:
 *   get:
 *     tags: [Courses]
 *     summary: Get all courses
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of courses
 *       500:
 *         description: Server error
 */
router.get("/courses", courseController.getCourses);

/**
 * @swagger
 * /api/courses/search:
 *   get:
 *     tags: [Courses]
 *     summary: Search courses
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by code, name, description
 *     responses:
 *       200:
 *         description: Matching courses
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/courses/search", courseController.searchCourses);

/**
 * @swagger
 * /api/courses/{id}:
 *   get:
 *     tags: [Courses]
 *     summary: Get a course by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course details
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.get("/courses/:id", courseController.getCourseById);

/**
 * @swagger
 * /api/courses/{id}:
 *   put:
 *     tags: [Courses]
 *     summary: Update a course by ID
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
 *             required: [department_id, code, name, credits]
 *             properties:
 *               department_id:
 *                 type: integer
 *               code:
 *                 type: string
 *               name:
 *                 type: string
 *               credits:
 *                 type: integer
 *               description:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Course updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.put("/courses/:id", authenticate, authorize("admin", "teacher"), courseController.updateCourse);

/**
 * @swagger
 * /api/courses/{id}:
 *   delete:
 *     tags: [Courses]
 *     summary: Delete a course by ID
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
 *         description: Course deleted
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
router.delete("/courses/:id", authenticate, authorize("admin"), courseController.deleteCourse);

module.exports = router;
