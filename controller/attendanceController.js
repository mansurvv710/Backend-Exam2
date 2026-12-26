const { Attendance, Lesson, Student } = require("../model");
const { validateAttendance } = require("../validation/attendanceValidation");
const { Op, UniqueConstraintError } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const attendanceInclude = [
    { model: Lesson, as: "lesson" },
    { model: Student, as: "student" }
];

exports.createAttendance = async (req, res) => {
    const { error, value } = validateAttendance(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const lesson = await Lesson.findByPk(value.lesson_id);
        if (!lesson) return res.status(404).send("Lesson not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        const attendance = await Attendance.create(value);
        res.status(201).send(attendance);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Attendance already exists for this lesson and student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getAttendance = async (req, res) => {
    try {
        const attendance = await findAllWithPagination(Attendance, { include: attendanceInclude }, req);
        res.status(200).send(attendance);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getAttendanceById = async (req, res) => {
    try {
        const attendance = await Attendance.findByPk(req.params.id, { include: attendanceInclude });
        if (!attendance) return res.status(404).send("Attendance not found");
        res.status(200).send(attendance);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateAttendance = async (req, res) => {
    const { error, value } = validateAttendance(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const attendance = await Attendance.findByPk(req.params.id);
        if (!attendance) return res.status(404).send("Attendance not found");

        const lesson = await Lesson.findByPk(value.lesson_id);
        if (!lesson) return res.status(404).send("Lesson not found");

        const student = await Student.findByPk(value.student_id);
        if (!student) return res.status(404).send("Student not found");

        await attendance.update(value);
        res.status(200).send(attendance);
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Attendance already exists for this lesson and student");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteAttendance = async (req, res) => {
    try {
        const attendance = await Attendance.findByPk(req.params.id);
        if (!attendance) return res.status(404).send("Attendance not found");
        const attendanceData = attendance.toJSON();
        await attendance.destroy();
        res.status(200).send(attendanceData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchAttendance = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const attendance = await findAllWithPagination(Attendance, {
            where: {
                [Op.or]: [
                    { reason: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: attendanceInclude
        }, req);
        res.status(200).send(attendance);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
