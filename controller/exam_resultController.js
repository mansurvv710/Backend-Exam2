const { ExamResult, Exam, Student } = require("../model");
const { validateExamResult } = require("../validation/exam_resultValidation");
const { UniqueConstraintError, Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const examResultInclude = [
    { model: Exam, as: "exam" },
    { model: Student, as: "student" }
];

exports.createExamResult = async (req, res) => {
    const { error, value } = validateExamResult(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const exam = await Exam.findByPk(value.exam_id);
        if (!exam) return res.status(404).send("Exam not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        if (value.is_retake) {
            const regularResult = await ExamResult.findOne({
                where: { exam_id: value.exam_id, student_id: value.student_id, is_retake: false }
            });
            if (!regularResult) return res.status(400).send("Regular exam result must exist before a retake");
        }

        if (value.score > exam.max_score) {
            return res.status(400).send("Score cannot exceed exam max score");
        }

        const examResult = await ExamResult.create(value);
        res.status(201).send(examResult);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Exam result already exists for this student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getExamResults = async (req, res) => {
    try {
        const examResults = await findAllWithPagination(ExamResult, { include: examResultInclude }, req);
        res.status(200).send(examResults);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getExamResultById = async (req, res) => {
    try {
        const examResult = await ExamResult.findByPk(req.params.id, { include: examResultInclude });
        if (!examResult) return res.status(404).send("Exam result not found");
        res.status(200).send(examResult);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateExamResult = async (req, res) => {
    const { error, value } = validateExamResult(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const examResult = await ExamResult.findByPk(req.params.id);
        if (!examResult) return res.status(404).send("Exam result not found");

        const exam = await Exam.findByPk(value.exam_id);
        if (!exam) return res.status(404).send("Exam not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        if (value.is_retake) {
            const regularResult = await ExamResult.findOne({
                where: {
                    exam_id: value.exam_id,
                    student_id: value.student_id,
                    is_retake: false,
                    id: { [Op.ne]: examResult.id }
                }
            });
            if (!regularResult) return res.status(400).send("Regular exam result must exist before a retake");
        }

        if (!value.is_retake && (value.exam_id !== examResult.exam_id || value.student_id !== examResult.student_id)) {
            const existingRetake = await ExamResult.findOne({
                where: {
                    exam_id: examResult.exam_id,
                    student_id: examResult.student_id,
                    is_retake: true
                }
            });
            if (existingRetake) {
                return res.status(400).send("Cannot change exam or student while a retake exists");
            }
        }

        if (value.score > exam.max_score) {
            return res.status(400).send("Score cannot exceed exam max score");
        }

        await examResult.update(value);
        res.status(200).send(examResult);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Exam result already exists for this student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteExamResult = async (req, res) => {
    try {
        const examResult = await ExamResult.findByPk(req.params.id);
        if (!examResult) return res.status(404).send("Exam result not found");
        const examResultData = examResult.toJSON();
        await examResult.destroy();
        res.status(200).send(examResultData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchExamResults = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const examResults = await findAllWithPagination(ExamResult, {
            where: {
                [Op.or]: [
                    where(cast(col("ExamResult.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("ExamResult.exam_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("ExamResult.student_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("ExamResult.score"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("ExamResult.is_retake"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: examResultInclude
        }, req);
        res.status(200).send(examResults);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
