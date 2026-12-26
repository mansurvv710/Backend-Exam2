const { Course, Department } = require("../model");
const { validateCourse } = require("../validation/courseValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const courseInclude = [
    { model: Department, as: "department" }
];

exports.createCourse = async (req, res) => {
    const { error, value } = validateCourse(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        const course = await Course.create(value);
        res.status(201).send(course);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Course code already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCourses = async (req, res) => {
    try {
        const courses = await findAllWithPagination(Course, { include: courseInclude }, req);
        res.status(200).send(courses);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCourseById = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id, { include: courseInclude });
        if (!course) return res.status(404).send("Course not found");
        res.status(200).send(course);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateCourse = async (req, res) => {
    const { error, value } = validateCourse(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).send("Course not found");

        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        await course.update(value);
        res.status(200).send(course);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Course code already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteCourse = async (req, res) => {
    try {
        const course = await Course.findByPk(req.params.id);
        if (!course) return res.status(404).send("Course not found");
        const courseData = course.toJSON();
        await course.destroy();
        res.status(200).send(courseData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchCourses = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const courses = await findAllWithPagination(Course, {
            where: {
                [Op.or]: [
                    { code: { [Op.iLike]: `%${query}%` } },
                    { name: { [Op.iLike]: `%${query}%` } },
                    { description: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: courseInclude
        }, req);
        res.status(200).send(courses);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
