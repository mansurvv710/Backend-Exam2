const express = require("express");
const router = express.Router();
const roomController = require("../controller/roomController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Rooms
 *   description: Room management
 */

/**
 * @swagger
 * /api/rooms:
 *   post:
 *     tags: [Rooms]
 *     summary: Create a new room
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [building_id, room_number, capacity, room_type, has_projector]
 *             properties:
 *               building_id:
 *                 type: integer
 *               room_number:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               room_type:
 *                 type: string
 *               has_projector:
 *                 type: boolean
 *     responses:
 *       201:
 *         description: Room created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/rooms", authenticate, authorize("admin", "teacher"), roomController.createRoom);

/**
 * @swagger
 * /api/rooms:
 *   get:
 *     tags: [Rooms]
 *     summary: Get all rooms
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of rooms
 *       500:
 *         description: Server error
 */
router.get("/rooms", roomController.getRooms);

/**
 * @swagger
 * /api/rooms/search:
 *   get:
 *     tags: [Rooms]
 *     summary: Search rooms
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by room_number, room_type
 *     responses:
 *       200:
 *         description: Matching rooms
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/rooms/search", roomController.searchRooms);

/**
 * @swagger
 * /api/rooms/{id}:
 *   get:
 *     tags: [Rooms]
 *     summary: Get a room by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Room details
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.get("/rooms/:id", roomController.getRoomById);

/**
 * @swagger
 * /api/rooms/{id}:
 *   put:
 *     tags: [Rooms]
 *     summary: Update a room by ID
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
 *             required: [building_id, room_number, capacity, room_type, has_projector]
 *             properties:
 *               building_id:
 *                 type: integer
 *               room_number:
 *                 type: string
 *               capacity:
 *                 type: integer
 *               room_type:
 *                 type: string
 *               has_projector:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Room updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.put("/rooms/:id", authenticate, authorize("admin", "teacher"), roomController.updateRoom);

/**
 * @swagger
 * /api/rooms/{id}:
 *   delete:
 *     tags: [Rooms]
 *     summary: Delete a room by ID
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
 *         description: Room deleted
 *       404:
 *         description: Room not found
 *       500:
 *         description: Server error
 */
router.delete("/rooms/:id", authenticate, authorize("admin"), roomController.deleteRoom);

module.exports = router;
