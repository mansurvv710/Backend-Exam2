const { StudentParent, Student, Parent } = require("../model");
const { validateStudentParent } = require("../validation/student_parentValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const studentParentInclude = [
    { model: Student, as: "student" },
    { model: Parent, as: "parent" }
];

exports.createStudentParent = async (req, res) => {
    const { error, value } = validateStudentParent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const parent = await Parent.findByPk(value.parent_id);
        if (!parent) return res.status(404).send("Parent not found");

        const studentParent = await StudentParent.create(value);
        res.status(201).send(studentParent);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student parent already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentParents = async (req, res) => {
    try {
        const studentParents = await findAllWithPagination(StudentParent, { include: studentParentInclude }, req);
        res.status(200).send(studentParents);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentParentById = async (req, res) => {
    try {
        const studentParent = await StudentParent.findByPk(req.params.id, { include: studentParentInclude });
        if (!studentParent) return res.status(404).send("Student parent not found");
        res.status(200).send(studentParent);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateStudentParent = async (req, res) => {
    const { error, value } = validateStudentParent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentParent = await StudentParent.findByPk(req.params.id);
        if (!studentParent) return res.status(404).send("Student parent not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const parent = await Parent.findByPk(value.parent_id);
        if (!parent) return res.status(404).send("Parent not found");

        await studentParent.update(value);
        res.status(200).send(studentParent);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student parent already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteStudentParent = async (req, res) => {
    try {
        const studentParent = await StudentParent.findByPk(req.params.id);
        if (!studentParent) return res.status(404).send("Student parent not found");
        const studentParentData = studentParent.toJSON();
        await studentParent.destroy();
        res.status(200).send(studentParentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchStudentParents = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentParents = await findAllWithPagination(StudentParent, {
            where: {
                [Op.or]: [
                    { relation: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: studentParentInclude
        }, req);
        res.status(200).send(studentParents);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
