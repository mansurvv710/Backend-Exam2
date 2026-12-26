const { StudentProfile, Student } = require("../model");
const { validateStudentProfile } = require("../validation/student_profileValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const studentProfileInclude = [
    { model: Student, as: "student" }
];

exports.createStudentProfile = async (req, res) => {
    const { error, value } = validateStudentProfile(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const studentProfile = await StudentProfile.create(value);
        res.status(201).send(studentProfile);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student profile already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentProfiles = async (req, res) => {
    try {
        const studentProfiles = await findAllWithPagination(StudentProfile, { include: studentProfileInclude }, req);
        res.status(200).send(studentProfiles);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getStudentProfileById = async (req, res) => {
    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id, { include: studentProfileInclude });
        if (!studentProfile) return res.status(404).send("Student profile not found");
        res.status(200).send(studentProfile);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateStudentProfile = async (req, res) => {
    const { error, value } = validateStudentProfile(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id);
        if (!studentProfile) return res.status(404).send("Student profile not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        await studentProfile.update(value);
        res.status(200).send(studentProfile);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Student profile already exists");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteStudentProfile = async (req, res) => {
    try {
        const studentProfile = await StudentProfile.findByPk(req.params.id);
        if (!studentProfile) return res.status(404).send("Student profile not found");
        const studentProfileData = studentProfile.toJSON();
        await studentProfile.destroy();
        res.status(200).send(studentProfileData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchStudentProfiles = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const studentProfiles = await findAllWithPagination(StudentProfile, {
            where: {
                [Op.or]: [
                    { passport_series: { [Op.iLike]: `%${query}%` } },
                    { home_address: { [Op.iLike]: `%${query}%` } },
                    { city: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: studentProfileInclude
        }, req);
        res.status(200).send(studentProfiles);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
