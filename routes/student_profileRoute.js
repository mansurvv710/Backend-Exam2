const express = require("express");
const router = express.Router();
const studentProfileController = require("../controller/student_profileController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Student profiles
 *   description: Student profile management
 */

/**
 * @swagger
 * /api/student-profiles:
 *   post:
 *     tags: [Student profiles]
 *     summary: Create a new student profile
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, has_dormitory]
 *             properties:
 *               student_id:
 *                 type: integer
 *               passport_series:
 *                 type: string
 *                 nullable: true
 *               home_address:
 *                 type: string
 *                 nullable: true
 *               city:
 *                 type: string
 *                 nullable: true
 *               has_dormitory:
 *                 type: boolean
 *               photo_url:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Student profile created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       409:
 *         description: Student profile already exists
 *       500:
 *         description: Server error
 */
router.post("/student-profiles", authenticate, authorize("admin", "teacher"), studentProfileController.createStudentProfile);

/**
 * @swagger
 * /api/student-profiles:
 *   get:
 *     tags: [Student profiles]
 *     summary: Get all student profiles
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of student profiles
 *       500:
 *         description: Server error
 */
router.get("/student-profiles", studentProfileController.getStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/search:
 *   get:
 *     tags: [Student profiles]
 *     summary: Search student profiles
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by passport_series, home_address, city
 *     responses:
 *       200:
 *         description: Matching student profiles
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/student-profiles/search", studentProfileController.searchStudentProfiles);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   get:
 *     tags: [Student profiles]
 *     summary: Get a student profile by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Student profile details
 *       404:
 *         description: Student profile not found
 *       500:
 *         description: Server error
 */
router.get("/student-profiles/:id", studentProfileController.getStudentProfileById);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   put:
 *     tags: [Student profiles]
 *     summary: Update a student profile by ID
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
 *             required: [student_id, has_dormitory]
 *             properties:
 *               student_id:
 *                 type: integer
 *               passport_series:
 *                 type: string
 *                 nullable: true
 *               home_address:
 *                 type: string
 *                 nullable: true
 *               city:
 *                 type: string
 *                 nullable: true
 *               has_dormitory:
 *                 type: boolean
 *               photo_url:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Student profile updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Student profile not found
 *       409:
 *         description: Student profile already exists
 *       500:
 *         description: Server error
 */
router.put("/student-profiles/:id", authenticate, authorize("admin", "teacher"), studentProfileController.updateStudentProfile);

/**
 * @swagger
 * /api/student-profiles/{id}:
 *   delete:
 *     tags: [Student profiles]
 *     summary: Delete a student profile by ID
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
 *         description: Student profile deleted
 *       404:
 *         description: Student profile not found
 *       500:
 *         description: Server error
 */
router.delete("/student-profiles/:id", authenticate, authorize("admin"), studentProfileController.deleteStudentProfile);

module.exports = router;
