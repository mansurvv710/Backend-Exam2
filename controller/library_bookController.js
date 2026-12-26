const { LibraryBook } = require("../model");
const { validateLibraryBook } = require("../validation/library_bookValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

exports.createLibraryBook = async (req, res) => {
    const { error, value } = validateLibraryBook(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const libraryBook = await LibraryBook.create(value);
        res.status(201).send(libraryBook);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Library book ISBN already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getLibraryBooks = async (req, res) => {
    try {
        const libraryBooks = await findAllWithPagination(LibraryBook, {}, req);
        res.status(200).send(libraryBooks);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getLibraryBookById = async (req, res) => {
    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");
        res.status(200).send(libraryBook);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateLibraryBook = async (req, res) => {
    const { error, value } = validateLibraryBook(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");

        await libraryBook.update(value);
        res.status(200).send(libraryBook);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Library book ISBN already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteLibraryBook = async (req, res) => {
    try {
        const libraryBook = await LibraryBook.findByPk(req.params.id);
        if (!libraryBook) return res.status(404).send("Library book not found");
        const libraryBookData = libraryBook.toJSON();
        await libraryBook.destroy();
        res.status(200).send(libraryBookData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchLibraryBooks = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const libraryBooks = await findAllWithPagination(LibraryBook, {
            where: {
                [Op.or]: [
                    { title: { [Op.iLike]: `%${query}%` } },
                    { author: { [Op.iLike]: `%${query}%` } },
                    { isbn: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }, req);
        res.status(200).send(libraryBooks);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
