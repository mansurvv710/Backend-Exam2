const { Student, Group } = require("../model");
const { validateStudent } = require("../validation/studentValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const studentInclude = [
    { model: Group, as: "group" }
];

exports.createStudent = async (req, res) => {
    const { error, value } = validateStudent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const group = await Group.findByPk(value.group_id);
        if (!group) return res.status(404).send("Group not found");

        const student = await Student.create(value);
        res.status(201).send(student);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudents = async (req, res) => {
    try {
        const students = await findAllWithPagination(Student, { include: studentInclude }, req);
        res.status(200).send(students);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id, { include: studentInclude });
        if (!student) return res.status(404).send("Student not found");
        res.status(200).send(student);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateStudent = async (req, res) => {
    const { error, value } = validateStudent(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).send("Student not found");

        const group = await Group.findByPk(value.group_id);
        if (!group) return res.status(404).send("Group not found");

        await student.update(value);
        res.status(200).send(student);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByPk(req.params.id);
        if (!student) return res.status(404).send("Student not found");
        const studentData = student.toJSON();
        await student.destroy();
        res.status(200).send(studentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchStudents = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const students = await findAllWithPagination(Student, {
            where: {
                [Op.or]: [
                    { first_name: { [Op.iLike]: `%${query}%` } },
                    { last_name: { [Op.iLike]: `%${query}%` } },
                    { gender: { [Op.iLike]: `%${query}%` } },
                    { email: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } },
                    { status: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: studentInclude
        }, req);
        res.status(200).send(students);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
