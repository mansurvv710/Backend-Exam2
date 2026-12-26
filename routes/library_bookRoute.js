const express = require("express");
const router = express.Router();
const libraryBookController = require("../controller/library_bookController");
const { authenticate, authorize } = require("../middleware/authMiddleware");
const validateId = require("../middleware/validateId");

router.param("id", validateId);

/**
 * @swagger
 * tags:
 *   name: Library books
 *   description: Library book management
 */

/**
 * @swagger
 * /api/library-books:
 *   post:
 *     tags: [Library books]
 *     summary: Create a new library book
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [title, author, copies_total]
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *                 nullable: true
 *               published_year:
 *                 type: integer
 *                 nullable: true
 *               copies_total:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Library book created
 *       400:
 *         description: Invalid input
 *       500:
 *         description: Server error
 */
router.post("/library-books", authenticate, authorize("admin", "teacher"), libraryBookController.createLibraryBook);

/**
 * @swagger
 * /api/library-books:
 *   get:
 *     tags: [Library books]
 *     summary: Get all library books
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *     responses:
 *       200:
 *         description: List of library books
 *       500:
 *         description: Server error
 */
router.get("/library-books", libraryBookController.getLibraryBooks);

/**
 * @swagger
 * /api/library-books/search:
 *   get:
 *     tags: [Library books]
 *     summary: Search library books
 *     parameters:
 *       - $ref: '#/components/parameters/Limit'
 *       - $ref: '#/components/parameters/Page'
 *       - $ref: '#/components/parameters/Offset'
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *         description: Search by title, author, isbn
 *     responses:
 *       200:
 *         description: Matching library books
 *       400:
 *         description: Search query is required
 *       500:
 *         description: Server error
 */
router.get("/library-books/search", libraryBookController.searchLibraryBooks);

/**
 * @swagger
 * /api/library-books/{id}:
 *   get:
 *     tags: [Library books]
 *     summary: Get a library book by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Library book details
 *       404:
 *         description: Library book not found
 *       500:
 *         description: Server error
 */
router.get("/library-books/:id", libraryBookController.getLibraryBookById);

/**
 * @swagger
 * /api/library-books/{id}:
 *   put:
 *     tags: [Library books]
 *     summary: Update a library book by ID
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
 *             required: [title, author, copies_total]
 *             properties:
 *               title:
 *                 type: string
 *               author:
 *                 type: string
 *               isbn:
 *                 type: string
 *                 nullable: true
 *               published_year:
 *                 type: integer
 *                 nullable: true
 *               copies_total:
 *                 type: integer
 *     responses:
 *       200:
 *         description: Library book updated
 *       400:
 *         description: Invalid input
 *       404:
 *         description: Library book not found
 *       500:
 *         description: Server error
 */
router.put("/library-books/:id", authenticate, authorize("admin", "teacher"), libraryBookController.updateLibraryBook);

/**
 * @swagger
 * /api/library-books/{id}:
 *   delete:
 *     tags: [Library books]
 *     summary: Delete a library book by ID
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
 *         description: Library book deleted
 *       404:
 *         description: Library book not found
 *       500:
 *         description: Server error
 */
router.delete("/library-books/:id", authenticate, authorize("admin"), libraryBookController.deleteLibraryBook);

module.exports = router;
