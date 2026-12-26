const { CourseOffering, Course, Semester, Teacher } = require("../model");
const { validateCourseOffering } = require("../validation/course_offeringValidation");
const { Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const courseOfferingInclude = [
    { model: Course, as: "course" },
    { model: Semester, as: "semester" },
    { model: Teacher, as: "teacher" }
];

exports.createCourseOffering = async (req, res) => {
    const { error, value } = validateCourseOffering(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const course = await Course.findByPk(value.course_id);
        if (!course) return res.status(404).send("Course not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        const teacher = await Teacher.findByPk(value.teacher_id);
        if (!teacher) return res.status(404).send("Teacher not found");

        const courseOffering = await CourseOffering.create(value);
        res.status(201).send(courseOffering);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCourseOfferings = async (req, res) => {
    try {
        const courseOfferings = await findAllWithPagination(CourseOffering, { include: courseOfferingInclude }, req);
        res.status(200).send(courseOfferings);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCourseOfferingById = async (req, res) => {
    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id, { include: courseOfferingInclude });
        if (!courseOffering) return res.status(404).send("Course offering not found");
        res.status(200).send(courseOffering);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateCourseOffering = async (req, res) => {
    const { error, value } = validateCourseOffering(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id);
        if (!courseOffering) return res.status(404).send("Course offering not found");

        const course = await Course.findByPk(value.course_id);
        if (!course) return res.status(404).send("Course not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        const teacher = await Teacher.findByPk(value.teacher_id);
        if (!teacher) return res.status(404).send("Teacher not found");

        await courseOffering.update(value);
        res.status(200).send(courseOffering);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteCourseOffering = async (req, res) => {
    try {
        const courseOffering = await CourseOffering.findByPk(req.params.id);
        if (!courseOffering) return res.status(404).send("Course offering not found");
        const courseOfferingData = courseOffering.toJSON();
        await courseOffering.destroy();
        res.status(200).send(courseOfferingData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchCourseOfferings = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const courseOfferings = await findAllWithPagination(CourseOffering, {
            where: {
                [Op.or]: [
                    where(cast(col("CourseOffering.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CourseOffering.course_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CourseOffering.semester_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CourseOffering.teacher_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CourseOffering.max_students"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: courseOfferingInclude
        }, req);
        res.status(200).send(courseOfferings);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
