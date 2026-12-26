const { Submission, Assignment, Student } = require("../model");
const { validateSubmission } = require("../validation/submissionValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const submissionInclude = [
    { model: Assignment, as: "assignment" },
    { model: Student, as: "student" }
];

exports.createSubmission = async (req, res) => {
    const { error, value } = validateSubmission(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const assignment = await Assignment.findByPk(value.assignment_id);
        if (!assignment) return res.status(404).send("Assignment not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        if (value.score != null && value.score > assignment.max_score) {
            return res.status(400).send("Score cannot exceed assignment max score");
        }

        const submission = await Submission.create(value);
        res.status(201).send(submission);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Submission already exists for this assignment and student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getSubmissions = async (req, res) => {
    try {
        const submissions = await findAllWithPagination(Submission, { include: submissionInclude }, req);
        res.status(200).send(submissions);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getSubmissionById = async (req, res) => {
    try {
        const submission = await Submission.findByPk(req.params.id, { include: submissionInclude });
        if (!submission) return res.status(404).send("Submission not found");
        res.status(200).send(submission);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateSubmission = async (req, res) => {
    const { error, value } = validateSubmission(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const submission = await Submission.findByPk(req.params.id);
        if (!submission) return res.status(404).send("Submission not found");

        const assignment = await Assignment.findByPk(value.assignment_id);
        if (!assignment) return res.status(404).send("Assignment not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        if (value.score != null && value.score > assignment.max_score) {
            return res.status(400).send("Score cannot exceed assignment max score");
        }

        await submission.update(value);
        res.status(200).send(submission);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Submission already exists for this assignment and student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteSubmission = async (req, res) => {
    try {
        const submission = await Submission.findByPk(req.params.id);
        if (!submission) return res.status(404).send("Submission not found");
        const submissionData = submission.toJSON();
        await submission.destroy();
        res.status(200).send(submissionData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchSubmissions = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const submissions = await findAllWithPagination(Submission, {
            where: {
                [Op.or]: [
                    { file_url: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: submissionInclude
        }, req);
        res.status(200).send(submissions);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
