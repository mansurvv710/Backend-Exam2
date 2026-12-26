const { TuitionPayment, Student, Semester } = require("../model");
const { validateTuitionPayment } = require("../validation/tuition_paymentValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const tuitionPaymentInclude = [
    { model: Student, as: "student" },
    { model: Semester, as: "semester" }
];

exports.createTuitionPayment = async (req, res) => {
    const { error, value } = validateTuitionPayment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        const tuitionPayment = await TuitionPayment.create(value);
        res.status(201).send(tuitionPayment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getTuitionPayments = async (req, res) => {
    try {
        const tuitionPayments = await findAllWithPagination(TuitionPayment, { include: tuitionPaymentInclude }, req);
        res.status(200).send(tuitionPayments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getTuitionPaymentById = async (req, res) => {
    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id, { include: tuitionPaymentInclude });
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");
        res.status(200).send(tuitionPayment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateTuitionPayment = async (req, res) => {
    const { error, value } = validateTuitionPayment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        await tuitionPayment.update(value);
        res.status(200).send(tuitionPayment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteTuitionPayment = async (req, res) => {
    try {
        const tuitionPayment = await TuitionPayment.findByPk(req.params.id);
        if (!tuitionPayment) return res.status(404).send("Tuition payment not found");
        const tuitionPaymentData = tuitionPayment.toJSON();
        await tuitionPayment.destroy();
        res.status(200).send(tuitionPaymentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchTuitionPayments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const tuitionPayments = await findAllWithPagination(TuitionPayment, {
            where: {
                [Op.or]: [
                    { method: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: tuitionPaymentInclude
        }, req);
        res.status(200).send(tuitionPayments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
