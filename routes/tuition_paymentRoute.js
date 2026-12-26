const express = require("express");
const router = express.Router();
const tuitionPaymentController = require("../controller/tuition_paymentController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Tuition payments
 *   description: Tuition payment management
 */

/**
 * @swagger
 * /api/tuition-payments:
 *   post:
 *     tags: [Tuition payments]
 *     summary: Create a new tuition payment
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [student_id, semester_id, amount, method, paid_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       201:
 *         description: Tuition payment created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/tuition-payments", authenticate, authorize("admin", "teacher"), tuitionPaymentController.createTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments:
 *   get:
 *     tags: [Tuition payments]
 *     summary: Get all tuition payments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of tuition payments
 *       500:
 *         description: Server error
 */
router.get("/tuition-payments", tuitionPaymentController.getTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/search:
 *   get:
 *     tags: [Tuition payments]
 *     summary: Search tuition payments
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by method
 *     responses:
 *       200:
 *         description: Matching tuition payments
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/tuition-payments/search", tuitionPaymentController.searchTuitionPayments);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   get:
 *     tags: [Tuition payments]
 *     summary: Get a tuition payment by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Tuition payment details
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.get("/tuition-payments/:id", tuitionPaymentController.getTuitionPaymentById);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   put:
 *     tags: [Tuition payments]
 *     summary: Update a tuition payment by ID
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
 *             required: [student_id, semester_id, amount, method, paid_at]
 *             properties:
 *               student_id:
 *                 type: integer
 *               semester_id:
 *                 type: integer
 *               amount:
 *                 type: number
 *               method:
 *                 type: string
 *               paid_at:
 *                 type: string
 *                 format: date-time
 *     responses:
 *       200:
 *         description: Tuition payment updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.put("/tuition-payments/:id", authenticate, authorize("admin", "teacher"), tuitionPaymentController.updateTuitionPayment);

/**
 * @swagger
 * /api/tuition-payments/{id}:
 *   delete:
 *     tags: [Tuition payments]
 *     summary: Delete a tuition payment by ID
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
 *         description: Tuition payment deleted
 *       404:
 *         description: Tuition payment not found
 *       500:
 *         description: Server error
 */
router.delete("/tuition-payments/:id", authenticate, authorize("admin"), tuitionPaymentController.deleteTuitionPayment);

module.exports = router;
