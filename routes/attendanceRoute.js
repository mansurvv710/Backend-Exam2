const express = require("express");
const router = express.Router();
const attendanceController = require("../controller/attendanceController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Attendance
 *   description: Attendance management (singular name follows the ERD)
 */

/**
 * @swagger
 * /api/attendance:
 *   post:
 *     tags: [Attendance]
 *     summary: Create a new attendance
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [lesson_id, student_id, is_present]
 *             properties:
 *               lesson_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               is_present:
 *                 type: boolean
 *               reason:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Attendance created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/attendance", authenticate, authorize("admin", "teacher"), attendanceController.createAttendance);

/**
 * @swagger
 * /api/attendance:
 *   get:
 *     tags: [Attendance]
 *     summary: Get all attendance records
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of attendance records
 *       500:
 *         description: Server error
 */
router.get("/attendance", attendanceController.getAttendance);

/**
 * @swagger
 * /api/attendance/search:
 *   get:
 *     tags: [Attendance]
 *     summary: Search attendance records
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by reason
 *     responses:
 *       200:
 *         description: Matching attendance records
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/attendance/search", attendanceController.searchAttendance);

/**
 * @swagger
 * /api/attendance/{id}:
 *   get:
 *     tags: [Attendance]
 *     summary: Get a attendance by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Attendance details
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.get("/attendance/:id", attendanceController.getAttendanceById);

/**
 * @swagger
 * /api/attendance/{id}:
 *   put:
 *     tags: [Attendance]
 *     summary: Update a attendance by ID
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
 *             required: [lesson_id, student_id, is_present]
 *             properties:
 *               lesson_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               is_present:
 *                 type: boolean
 *               reason:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Attendance updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.put("/attendance/:id", authenticate, authorize("admin", "teacher"), attendanceController.updateAttendance);

/**
 * @swagger
 * /api/attendance/{id}:
 *   delete:
 *     tags: [Attendance]
 *     summary: Delete a attendance by ID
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
 *         description: Attendance deleted
 *       404:
 *         description: Attendance not found
 *       500:
 *         description: Server error
 */
router.delete("/attendance/:id", authenticate, authorize("admin"), attendanceController.deleteAttendance);

module.exports = router;
