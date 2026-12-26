const { Assignment, CourseOffering } = require("../model");
const { validateAssignment } = require("../validation/assignmentValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const assignmentInclude = [
    { model: CourseOffering, as: "offering" }
];

exports.createAssignment = async (req, res) => {
    const { error, value } = validateAssignment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const assignment = await Assignment.create(value);
        res.status(201).send(assignment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getAssignments = async (req, res) => {
    try {
        const assignments = await findAllWithPagination(Assignment, { include: assignmentInclude }, req);
        res.status(200).send(assignments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getAssignmentById = async (req, res) => {
    try {
        const assignment = await Assignment.findByPk(req.params.id, { include: assignmentInclude });
        if (!assignment) return res.status(404).send("Assignment not found");
        res.status(200).send(assignment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateAssignment = async (req, res) => {
    const { error, value } = validateAssignment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const assignment = await Assignment.findByPk(req.params.id);
        if (!assignment) return res.status(404).send("Assignment not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        await assignment.update(value);
        res.status(200).send(assignment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteAssignment = async (req, res) => {
    try {
        const assignment = await Assignment.findByPk(req.params.id);
        if (!assignment) return res.status(404).send("Assignment not found");
        const assignmentData = assignment.toJSON();
        await assignment.destroy();
        res.status(200).send(assignmentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchAssignments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const assignments = await findAllWithPagination(Assignment, {
            where: {
                [Op.or]: [
                    { title: { [Op.iLike]: `%${query}%` } },
                    { description: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: assignmentInclude
        }, req);
        res.status(200).send(assignments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
