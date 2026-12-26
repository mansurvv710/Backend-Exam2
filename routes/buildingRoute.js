const express = require("express");
const router = express.Router();
const buildingController = require("../controller/buildingController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Buildings
 *   description: Building management
 */

/**
 * @swagger
 * /api/buildings:
 *   post:
 *     tags: [Buildings]
 *     summary: Create a new building
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, address, floors]
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               floors:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Building created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/buildings", authenticate, authorize("admin", "teacher"), buildingController.createBuilding);

/**
 * @swagger
 * /api/buildings:
 *   get:
 *     tags: [Buildings]
 *     summary: Get all buildings
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of buildings
 *       500:
 *         description: Server error
 */
router.get("/buildings", buildingController.getBuildings);

/**
 * @swagger
 * /api/buildings/search:
 *   get:
 *     tags: [Buildings]
 *     summary: Search buildings
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name, address
 *     responses:
 *       200:
 *         description: Matching buildings
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/buildings/search", buildingController.searchBuildings);

/**
 * @swagger
 * /api/buildings/{id}:
 *   get:
 *     tags: [Buildings]
 *     summary: Get a building by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Building details
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.get("/buildings/:id", buildingController.getBuildingById);

/**
 * @swagger
 * /api/buildings/{id}:
 *   put:
 *     tags: [Buildings]
 *     summary: Update a building by ID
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
 *             required: [name, address, floors]
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               floors:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Building updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.put("/buildings/:id", authenticate, authorize("admin", "teacher"), buildingController.updateBuilding);

/**
 * @swagger
 * /api/buildings/{id}:
 *   delete:
 *     tags: [Buildings]
 *     summary: Delete a building by ID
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
 *         description: Building deleted
 *       404:
 *         description: Building not found
 *       500:
 *         description: Server error
 */
router.delete("/buildings/:id", authenticate, authorize("admin"), buildingController.deleteBuilding);

module.exports = router;
