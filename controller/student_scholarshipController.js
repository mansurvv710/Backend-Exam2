const { StudentScholarship, Student, Scholarship, Semester } = require("../model");
const { validateStudentScholarship } = require("../validation/student_scholarshipValidation");
const { UniqueConstraintError, Op, cast, col, where } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const studentScholarshipInclude = [
    { model: Student, as: "student" },
    { model: Scholarship, as: "scholarship" },
    { model: Semester, as: "semester" }
];

exports.createStudentScholarship = async (req, res) => {
    const { error, value } = validateStudentScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const scholarship = await Scholarship.findByPk(value.scholarship_id);
        if (!scholarship) return res.status(404).send("Scholarship not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        const studentScholarship = await StudentScholarship.create(value);
        res.status(201).send(studentScholarship);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student scholarship already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentScholarships = async (req, res) => {
    try {
        const studentScholarships = await findAllWithPagination(StudentScholarship, { include: studentScholarshipInclude }, req);
        res.status(200).send(studentScholarships);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentScholarshipById = async (req, res) => {
    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id, { include: studentScholarshipInclude });
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");
        res.status(200).send(studentScholarship);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateStudentScholarship = async (req, res) => {
    const { error, value } = validateStudentScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id);
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const scholarship = await Scholarship.findByPk(value.scholarship_id);
        if (!scholarship) return res.status(404).send("Scholarship not found");

        const semester = await Semester.findByPk(value.semester_id);
        if (!semester) return res.status(404).send("Semester not found");

        await studentScholarship.update(value);
        res.status(200).send(studentScholarship);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student scholarship already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteStudentScholarship = async (req, res) => {
    try {
        const studentScholarship = await StudentScholarship.findByPk(req.params.id);
        if (!studentScholarship) return res.status(404).send("Student scholarship not found");
        const studentScholarshipData = studentScholarship.toJSON();
        await studentScholarship.destroy();
        res.status(200).send(studentScholarshipData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};


exports.searchStudentScholarships = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentScholarships = await findAllWithPagination(StudentScholarship, {
            where: {
                [Op.or]: [
                    where(cast(col("StudentScholarship.id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("StudentScholarship.student_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("StudentScholarship.scholarship_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("StudentScholarship.semester_id"), "TEXT"), { [Op.iLike]: `%${query}%` }),
                    where(cast(col("StudentScholarship.awarded_at"), "TEXT"), { [Op.iLike]: `%${query}%` })
                ]
            },
            include: studentScholarshipInclude
        }, req);
        res.status(200).send(studentScholarships);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
