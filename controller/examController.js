const { Exam, CourseOffering, Room } = require("../model");
const { validateExam } = require("../validation/examValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const examInclude = [
    { model: CourseOffering, as: "offering" },
    { model: Room, as: "room" }
];

exports.createExam = async (req, res) => {
    const { error, value } = validateExam(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const room = await Room.findByPk(value.room_id);
        if (!room) return res.status(404).send("Room not found");

        const exam = await Exam.create(value);
        res.status(201).send(exam);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getExams = async (req, res) => {
    try {
        const exams = await findAllWithPagination(Exam, { include: examInclude }, req);
        res.status(200).send(exams);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getExamById = async (req, res) => {
    try {
        const exam = await Exam.findByPk(req.params.id, { include: examInclude });
        if (!exam) return res.status(404).send("Exam not found");
        res.status(200).send(exam);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateExam = async (req, res) => {
    const { error, value } = validateExam(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const exam = await Exam.findByPk(req.params.id);
        if (!exam) return res.status(404).send("Exam not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const room = await Room.findByPk(value.room_id);
        if (!room) return res.status(404).send("Room not found");

        await exam.update(value);
        res.status(200).send(exam);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteExam = async (req, res) => {
    try {
        const exam = await Exam.findByPk(req.params.id);
        if (!exam) return res.status(404).send("Exam not found");
        const examData = exam.toJSON();
        await exam.destroy();
        res.status(200).send(examData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchExams = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const exams = await findAllWithPagination(Exam, {
            where: {
                [Op.or]: [
                    { exam_type: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: examInclude
        }, req);
        res.status(200).send(exams);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
