const { Teacher, Department } = require("../model");
const { validateTeacher } = require("../validation/teacherValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const teacherInclude = [
    { model: Department, as: "department" },
    { model: Teacher, as: "supervisor" }
];

exports.createTeacher = async (req, res) => {
    const { error, value } = validateTeacher(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        if (value.supervisor_id) {
            const supervisor = await Teacher.findByPk(value.supervisor_id);
            if (!supervisor) return res.status(404).send("Teacher not found");
        }

        const teacher = await Teacher.create(value);
        res.status(201).send(teacher);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Teacher email already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getTeachers = async (req, res) => {
    try {
        const teachers = await findAllWithPagination(Teacher, { include: teacherInclude }, req);
        res.status(200).send(teachers);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getTeacherById = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id, { include: teacherInclude });
        if (!teacher) return res.status(404).send("Teacher not found");
        res.status(200).send(teacher);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateTeacher = async (req, res) => {
    const { error, value } = validateTeacher(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) return res.status(404).send("Teacher not found");

        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        if (value.supervisor_id) {
            const supervisor = await Teacher.findByPk(value.supervisor_id);
            if (!supervisor) return res.status(404).send("Teacher not found");
        }

        await teacher.update(value);
        res.status(200).send(teacher);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Teacher email already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteTeacher = async (req, res) => {
    try {
        const teacher = await Teacher.findByPk(req.params.id);
        if (!teacher) return res.status(404).send("Teacher not found");
        const teacherData = teacher.toJSON();
        await teacher.destroy();
        res.status(200).send(teacherData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchTeachers = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const teachers = await findAllWithPagination(Teacher, {
            where: {
                [Op.or]: [
                    { first_name: { [Op.iLike]: `%${query}%` } },
                    { last_name: { [Op.iLike]: `%${query}%` } },
                    { academic_degree: { [Op.iLike]: `%${query}%` } },
                    { email: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: teacherInclude
        }, req);
        res.status(200).send(teachers);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
