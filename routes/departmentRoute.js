const express = require("express");
const router = express.Router();
const departmentController = require("../controller/departmentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Departments
 *   description: Department management
 */

/**
 * @swagger
 * /api/departments:
 *   post:
 *     tags: [Departments]
 *     summary: Create a new department
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [faculty_id, name]
 *             properties:
 *               faculty_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Department created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/departments", authenticate, authorize("admin", "teacher"), departmentController.createDepartment);

/**
 * @swagger
 * /api/departments:
 *   get:
 *     tags: [Departments]
 *     summary: Get all departments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of departments
 *       500:
 *         description: Server error
 */
router.get("/departments", departmentController.getDepartments);

/**
 * @swagger
 * /api/departments/search:
 *   get:
 *     tags: [Departments]
 *     summary: Search departments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by name, phone_number
 *     responses:
 *       200:
 *         description: Matching departments
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/departments/search", departmentController.searchDepartments);

/**
 * @swagger
 * /api/departments/{id}:
 *   get:
 *     tags: [Departments]
 *     summary: Get a department by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Department details
 *       404:
 *         description: Department not found
 *       500:
 *         description: Server error
 */
router.get("/departments/:id", departmentController.getDepartmentById);

/**
 * @swagger
 * /api/departments/{id}:
 *   put:
 *     tags: [Departments]
 *     summary: Update a department by ID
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
 *             required: [faculty_id, name]
 *             properties:
 *               faculty_id:
 *                 type: integer
 *               name:
 *                 type: string
 *               phone_number:
 *                 type: string
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Department updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Department not found
 *       500:
 *         description: Server error
 */
router.put("/departments/:id", authenticate, authorize("admin", "teacher"), departmentController.updateDepartment);

/**
 * @swagger
 * /api/departments/{id}:
 *   delete:
 *     tags: [Departments]
 *     summary: Delete a department by ID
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
 *         description: Department deleted
 *       404:
 *         description: Department not found
 *       500:
 *         description: Server error
 */
router.delete("/departments/:id", authenticate, authorize("admin"), departmentController.deleteDepartment);

module.exports = router;
