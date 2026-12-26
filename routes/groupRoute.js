const express = require("express");
const router = express.Router();
const groupController = require("../controller/groupController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Groups
 *   description: Group management
 */

/**
 * @swagger
 * /api/groups:
 *   post:
 *     tags: [Groups]
 *     summary: Create a new group
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [program_id, name, start_year, language]
 *             properties:
 *               program_id:
 *                 type: integer
 *               curator_id:
 *                 type: integer
 *                 nullable: true
 *               name:
 *                 type: string
 *               start_year:
 *                 type: integer
 *               language:
 *                 type: string
 *     responses:
 *       201:
 *         description: Group created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/groups", authenticate, authorize("admin", "teacher"), groupController.createGroup);

/**
 * @swagger
 * /api/groups:
 *   get:
 *     tags: [Groups]
 *     summary: Get all groups
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of groups
 *       500:
 *         description: Server error
 */
router.get("/groups", groupController.getGroups);

/**
 * @swagger
 * /api/groups/search:
 *   get:
 *     tags: [Groups]
 *     summary: Search groups
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name, language
 *     responses:
 *       200:
 *         description: Matching groups
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/groups/search", groupController.searchGroups);

/**
 * @swagger
 * /api/groups/{id}:
 *   get:
 *     tags: [Groups]
 *     summary: Get a group by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Group details
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.get("/groups/:id", groupController.getGroupById);

/**
 * @swagger
 * /api/groups/{id}:
 *   put:
 *     tags: [Groups]
 *     summary: Update a group by ID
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
 *             required: [program_id, name, start_year, language]
 *             properties:
 *               program_id:
 *                 type: integer
 *               curator_id:
 *                 type: integer
 *                 nullable: true
 *               name:
 *                 type: string
 *               start_year:
 *                 type: integer
 *               language:
 *                 type: string
 *     responses:
 *       200:
 *         description: Group updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.put("/groups/:id", authenticate, authorize("admin", "teacher"), groupController.updateGroup);

/**
 * @swagger
 * /api/groups/{id}:
 *   delete:
 *     tags: [Groups]
 *     summary: Delete a group by ID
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
 *         description: Group deleted
 *       404:
 *         description: Group not found
 *       500:
 *         description: Server error
 */
router.delete("/groups/:id", authenticate, authorize("admin"), groupController.deleteGroup);

module.exports = router;
