const express = require("express");
const router = express.Router();
const bookLoanController = require("../controller/book_loanController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Book loans
 *   description: Book loan management
 */

/**
 * @swagger
 * /api/book-loans:
 *   post:
 *     tags: [Book loans]
 *     summary: Create a new book loan
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [book_id, student_id, borrowed_at, due_date]
 *             properties:
 *               book_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *               due_date:
 *                 type: string
 *                 format: date
 *               returned_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *     responses:
 *       201:
 *         description: Book loan created
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Related record not found
 *       500:
 *         description: Server error
 */
router.post("/book-loans", authenticate, authorize("admin", "teacher"), bookLoanController.createBookLoan);

/**
 * @swagger
 * /api/book-loans:
 *   get:
 *     tags: [Book loans]
 *     summary: Get all book loans
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of book loans
 *       500:
 *         description: Server error
 */
router.get("/book-loans", bookLoanController.getBookLoans);

/**
 * @swagger
 * /api/book-loans/search:
 *   get:
 *     tags: [Book loans]
 *     summary: Search book loans
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by id, book_id, student_id, borrowed_at, due_date, returned_at
 *     responses:
 *       200:
 *         description: Matching book loans
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/book-loans/search", bookLoanController.searchBookLoans);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   get:
 *     tags: [Book loans]
 *     summary: Get a book loan by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Book loan details
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.get("/book-loans/:id", bookLoanController.getBookLoanById);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   put:
 *     tags: [Book loans]
 *     summary: Update a book loan by ID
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
 *             required: [book_id, student_id, borrowed_at, due_date]
 *             properties:
 *               book_id:
 *                 type: integer
 *               student_id:
 *                 type: integer
 *               borrowed_at:
 *                 type: string
 *                 format: date
 *               due_date:
 *                 type: string
 *                 format: date
 *               returned_at:
 *                 type: string
 *                 format: date
 *                 nullable: true
 *     responses:
 *       200:
 *         description: Book loan updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.put("/book-loans/:id", authenticate, authorize("admin", "teacher"), bookLoanController.updateBookLoan);

/**
 * @swagger
 * /api/book-loans/{id}:
 *   delete:
 *     tags: [Book loans]
 *     summary: Delete a book loan by ID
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
 *         description: Book loan deleted
 *       404:
 *         description: Book loan not found
 *       500:
 *         description: Server error
 */
router.delete("/book-loans/:id", authenticate, authorize("admin"), bookLoanController.deleteBookLoan);

module.exports = router;
