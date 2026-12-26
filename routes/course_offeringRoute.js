const express = require("express");
const router = express.Router();
const courseOfferingController = require("../controller/course_offeringController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Course offerings
 *   description: Course offering management
 */

/**
 * @swagger
 * /api/course-offerings:
 *   post:
 *     tags: [Course offerings]
 *     summary: Create a new course offering
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [course_id, semester_id, teacher_id, max_students]
 *             properties:
 *               course_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               max_students:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Course offering created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/course-offerings", authenticate, authorize("admin", "teacher"), courseOfferingController.createCourseOffering);

/**
 * @swagger
 * /api/course-offerings:
 *   get:
 *     tags: [Course offerings]
 *     summary: Get all course offerings
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of course offerings
 *       500:
 *         description: Server error
 */
router.get("/course-offerings", courseOfferingController.getCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/search:
 *   get:
 *     tags: [Course offerings]
 *     summary: Search course offerings
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, course_id, semester_id, teacher_id, max_students
 *     responses:
 *       200:
 *         description: Matching course offerings
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/course-offerings/search", courseOfferingController.searchCourseOfferings);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   get:
 *     tags: [Course offerings]
 *     summary: Get a course offering by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Course offering details
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.get("/course-offerings/:id", courseOfferingController.getCourseOfferingById);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   put:
 *     tags: [Course offerings]
 *     summary: Update a course offering by ID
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
 *             required: [course_id, semester_id, teacher_id, max_students]
 *             properties:
 *               course_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               teacher_id:
 *                 type: integer
 *               max_students:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Course offering updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.put("/course-offerings/:id", authenticate, authorize("admin", "teacher"), courseOfferingController.updateCourseOffering);

/**
 * @swagger
 * /api/course-offerings/{id}:
 *   delete:
 *     tags: [Course offerings]
 *     summary: Delete a course offering by ID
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
 *         description: Course offering deleted
 *       404:
 *         description: Course offering not found
 *       500:
 *         description: Server error
 */
router.delete("/course-offerings/:id", authenticate, authorize("admin"), courseOfferingController.deleteCourseOffering);

module.exports = router;
