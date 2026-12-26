const { CoursePrerequisite, Course } = require("../model");
const { validateCoursePrerequisite } = require("../validation/course_prerequisiteValidation");
const { UniqueConstraintError, Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const coursePrerequisiteInclude = [
    { model: Course, as: "course" },
    { model: Course, as: "prerequisite" }
];

exports.createCoursePrerequisite = async (req, res) => {
    const { error, value } = validateCoursePrerequisite(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    if (value.course_id === value.prerequisite_id) {
        return res.status(400).send("Course cannot be its own prerequisite");
    }

    try {
        const course = await Course.findByPk(value.course_id);
        if (!course) return res.status(404).send("Course not found");

        const prerequisite = await Course.findByPk(value.prerequisite_id);
        if (!prerequisite) return res.status(404).send("Course not found");

        const coursePrerequisite = await CoursePrerequisite.create(value);
        res.status(201).send(coursePrerequisite);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Course prerequisite already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCoursePrerequisites = async (req, res) => {
    try {
        const coursePrerequisites = await findAllWithPagination(CoursePrerequisite, { include: coursePrerequisiteInclude }, req);
        res.status(200).send(coursePrerequisites);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getCoursePrerequisiteById = async (req, res) => {
    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id, { include: coursePrerequisiteInclude });
        if (!coursePrerequisite) return res.status(404).send("Course prerequisite not found");
        res.status(200).send(coursePrerequisite);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateCoursePrerequisite = async (req, res) => {
    const { error, value } = validateCoursePrerequisite(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    if (value.course_id === value.prerequisite_id) {
        return res.status(400).send("Course cannot be its own prerequisite");
    }

    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
        if (!coursePrerequisite) return res.status(404).send("Course prerequisite not found");

        const course = await Course.findByPk(value.course_id);
        if (!course) return res.status(404).send("Course not found");

        const prerequisite = await Course.findByPk(value.prerequisite_id);
        if (!prerequisite) return res.status(404).send("Course not found");

        await coursePrerequisite.update(value);
        res.status(200).send(coursePrerequisite);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Course prerequisite already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteCoursePrerequisite = async (req, res) => {
    try {
        const coursePrerequisite = await CoursePrerequisite.findByPk(req.params.id);
        if (!coursePrerequisite) return res.status(404).send("Course prerequisite not found");
        const coursePrerequisiteData = coursePrerequisite.toJSON();
        await coursePrerequisite.destroy();
        res.status(200).send(coursePrerequisiteData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchCoursePrerequisites = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const coursePrerequisites = await findAllWithPagination(CoursePrerequisite, {
            where: {
                [Op.or]: [
                    where(cast(col("CoursePrerequisite.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CoursePrerequisite.course_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("CoursePrerequisite.prerequisite_id"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: coursePrerequisiteInclude
        }, req);
        res.status(200).send(coursePrerequisites);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
