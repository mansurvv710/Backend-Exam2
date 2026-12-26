const express = require("express");
const router = express.Router();
const submissionController = require("../controller/submissionController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Submissions
 *   description: Submission management
 */

/**
 * @swagger
 * /api/submissions:
 *   post:
 *     tags: [Submissions]
 *     summary: Create a new submission
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [assignment_id, student_id, submitted_at]
 *             properties:
 *               assignment_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *               file_url:
 *                 type: string
 *                 nullable: true
 *               score:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Submission created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/submissions", authenticate, authorize("admin", "teacher"), submissionController.createSubmission);

/**
 * @swagger
 * /api/submissions:
 *   get:
 *     tags: [Submissions]
 *     summary: Get all submissions
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of submissions
 *       500:
 *         description: Server error
 */
router.get("/submissions", submissionController.getSubmissions);

/**
 * @swagger
 * /api/submissions/search:
 *   get:
 *     tags: [Submissions]
 *     summary: Search submissions
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by file_url
 *     responses:
 *       200:
 *         description: Matching submissions
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/submissions/search", submissionController.searchSubmissions);

/**
 * @swagger
 * /api/submissions/{id}:
 *   get:
 *     tags: [Submissions]
 *     summary: Get a submission by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Submission details
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.get("/submissions/:id", submissionController.getSubmissionById);

/**
 * @swagger
 * /api/submissions/{id}:
 *   put:
 *     tags: [Submissions]
 *     summary: Update a submission by ID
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
 *             required: [assignment_id, student_id, submitted_at]
 *             properties:
 *               assignment_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               submitted_at:
 *                 type: string
 *                 format: date-time
 *               file_url:
 *                 type: string
 *                 nullable: true
 *               score:
 *                 type: integer
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Submission updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.put("/submissions/:id", authenticate, authorize("admin", "teacher"), submissionController.updateSubmission);

/**
 * @swagger
 * /api/submissions/{id}:
 *   delete:
 *     tags: [Submissions]
 *     summary: Delete a submission by ID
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
 *         description: Submission deleted
 *       404:
 *         description: Submission not found
 *       500:
 *         description: Server error
 */
router.delete("/submissions/:id", authenticate, authorize("admin"), submissionController.deleteSubmission);

module.exports = router;
