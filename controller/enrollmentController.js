const { Enrollment, Student, CourseOffering } = require("../model");
const { validateEnrollment } = require("../validation/enrollmentValidation");
const { UniqueConstraintError, Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const enrollmentInclude = [
    { model: Student, as: "student" },
    { model: CourseOffering, as: "offering" }
];

exports.createEnrollment = async (req, res) => {
    const { error, value } = validateEnrollment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        const enrolledCount = await Enrollment.count({ where: { offering_id: offering.id } });
        if (enrolledCount >= offering.max_students) {
            return res.status(400).send("Course offering is full");
        }

        const enrollment = await Enrollment.create(value);
        res.status(201).send(enrollment);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student is already enrolled in this course offering");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getEnrollments = async (req, res) => {
    try {
        const enrollments = await findAllWithPagination(Enrollment, { include: enrollmentInclude }, req);
        res.status(200).send(enrollments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getEnrollmentById = async (req, res) => {
    try {
        const enrollment = await Enrollment.findByPk(req.params.id, { include: enrollmentInclude });
        if (!enrollment) return res.status(404).send("Enrollment not found");
        res.status(200).send(enrollment);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateEnrollment = async (req, res) => {
    const { error, value } = validateEnrollment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const enrollment = await Enrollment.findByPk(req.params.id);
        if (!enrollment) return res.status(404).send("Enrollment not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        if (value.offering_id !== enrollment.offering_id) {
            const enrolledCount = await Enrollment.count({ where: { offering_id: offering.id } });
            if (enrolledCount >= offering.max_students) {
                return res.status(400).send("Course offering is full");
            }
        }

        await enrollment.update(value);
        res.status(200).send(enrollment);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student is already enrolled in this course offering");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findByPk(req.params.id);
        if (!enrollment) return res.status(404).send("Enrollment not found");
        const enrollmentData = enrollment.toJSON();
        await enrollment.destroy();
        res.status(200).send(enrollmentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchEnrollments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const enrollments = await findAllWithPagination(Enrollment, {
            where: {
                [Op.or]: [
                    where(cast(col("Enrollment.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Enrollment.student_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Enrollment.offering_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Enrollment.enrolled_at"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("Enrollment.final_grade"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: enrollmentInclude
        }, req);
        res.status(200).send(enrollments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
