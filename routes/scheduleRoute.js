const express = require("express");
const router = express.Router();
const scheduleController = require("../controller/scheduleController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Schedules
 *   description: Schedule management
 */

/**
 * @swagger
 * /api/schedules:
 *   post:
 *     tags: [Schedules]
 *     summary: Create a new schedule
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [offering_id, room_id, week_day, start_time, end_time]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               week_day:
 *                 type: integer
 *               start_time:
 *                 type: string
 *               end_time:
 *                 type: string
 *     responses:
 *       201:
 *         description: Schedule created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/schedules", authenticate, authorize("admin", "teacher"), scheduleController.createSchedule);

/**
 * @swagger
 * /api/schedules:
 *   get:
 *     tags: [Schedules]
 *     summary: Get all schedules
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of schedules
 *       500:
 *         description: Server error
 */
router.get("/schedules", scheduleController.getSchedules);

/**
 * @swagger
 * /api/schedules/search:
 *   get:
 *     tags: [Schedules]
 *     summary: Search schedules
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, offering_id, room_id, week_day, start_time, end_time
 *     responses:
 *       200:
 *         description: Matching schedules
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/schedules/search", scheduleController.searchSchedules);

/**
 * @swagger
 * /api/schedules/{id}:
 *   get:
 *     tags: [Schedules]
 *     summary: Get a schedule by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Schedule details
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.get("/schedules/:id", scheduleController.getScheduleById);

/**
 * @swagger
 * /api/schedules/{id}:
 *   put:
 *     tags: [Schedules]
 *     summary: Update a schedule by ID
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
 *             required: [offering_id, room_id, week_day, start_time, end_time]
 *             properties:
 *               offering_id:
 *                 type: integer
 *               room_id:
 *                 type: integer
 *               week_day:
 *                 type: integer
 *               start_time:
 *                 type: string
 *               end_time:
 *                 type: string
 *     responses:
 *       200:
 *         description: Schedule updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.put("/schedules/:id", authenticate, authorize("admin", "teacher"), scheduleController.updateSchedule);

/**
 * @swagger
 * /api/schedules/{id}:
 *   delete:
 *     tags: [Schedules]
 *     summary: Delete a schedule by ID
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
 *         description: Schedule deleted
 *       404:
 *         description: Schedule not found
 *       500:
 *         description: Server error
 */
router.delete("/schedules/:id", authenticate, authorize("admin"), scheduleController.deleteSchedule);

module.exports = router;
