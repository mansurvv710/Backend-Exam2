const { BookLoan, LibraryBook, Student } = require("../model");
const { validateBookLoan } = require("../validation/book_loanValidation");
const { Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const bookLoanInclude = [
    { model: LibraryBook, as: "book" },
    { model: Student, as: "student" }
];

exports.createBookLoan = async (req, res) => {
    const { error, value } = validateBookLoan(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const book = await LibraryBook.findByPk(value.book_id);
        if (!book) return res.status(404).send("Library book not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        if (value.returned_at === undefined || value.returned_at === null) {
            const activeLoans = await BookLoan.count({ where: { book_id: book.id, returned_at: null } });
            if (activeLoans >= book.copies_total) {
                return res.status(400).send("No available copies for this book");
            }
        }

        const bookLoan = await BookLoan.create(value);
        res.status(201).send(bookLoan);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getBookLoans = async (req, res) => {
    try {
        const bookLoans = await findAllWithPagination(BookLoan, { include: bookLoanInclude }, req);
        res.status(200).send(bookLoans);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getBookLoanById = async (req, res) => {
    try {
        const bookLoan = await BookLoan.findByPk(req.params.id, { include: bookLoanInclude });
        if (!bookLoan) return res.status(404).send("Book loan not found");
        res.status(200).send(bookLoan);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateBookLoan = async (req, res) => {
    const { error, value } = validateBookLoan(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const bookLoan = await BookLoan.findByPk(req.params.id);
        if (!bookLoan) return res.status(404).send("Book loan not found");

        const book = await LibraryBook.findByPk(value.book_id);
        if (!book) return res.status(404).send("Library book not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const effectiveReturnedAt = value.returned_at !== undefined ? value.returned_at : bookLoan.returned_at;
        if (effectiveReturnedAt === null) {
            const activeLoans = await BookLoan.count({
                where: {
                    book_id: value.book_id,
                    returned_at: null,
                    id: { [Op.ne]: bookLoan.id }
                }
            });
            if (activeLoans >= book.copies_total) {
                return res.status(400).send("No available copies for this book");
            }
        }

        await bookLoan.update(value);
        res.status(200).send(bookLoan);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteBookLoan = async (req, res) => {
    try {
        const bookLoan = await BookLoan.findByPk(req.params.id);
        if (!bookLoan) return res.status(404).send("Book loan not found");
        const bookLoanData = bookLoan.toJSON();
        await bookLoan.destroy();
        res.status(200).send(bookLoanData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchBookLoans = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const bookLoans = await findAllWithPagination(BookLoan, {
            where: {
                [Op.or]: [
                    where(cast(col("BookLoan.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("BookLoan.book_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("BookLoan.student_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("BookLoan.borrowed_at"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("BookLoan.due_date"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("BookLoan.returned_at"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: bookLoanInclude
        }, req);
        res.status(200).send(bookLoans);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
