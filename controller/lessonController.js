const { Lesson, CourseOffering, Room } = require("../model");
const { validateLesson } = require("../validation/lessonValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const lessonInclude = [
    { model: CourseOffering, as: "offering" },
    { model: Room, as: "room" }
];

exports.createLesson = async (req, res) => {
    const { error, value } = validateLesson(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        if (value.room_id) {
            const room = await Room.findByPk(value.room_id);
            if (!room) return res.status(404).send("Room not found");
        }

        const lesson = await Lesson.create(value);
        res.status(201).send(lesson);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getLessons = async (req, res) => {
    try {
        const lessons = await findAllWithPagination(Lesson, { include: lessonInclude }, req);
        res.status(200).send(lessons);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getLessonById = async (req, res) => {
    try {
        const lesson = await Lesson.findByPk(req.params.id, { include: lessonInclude });
        if (!lesson) return res.status(404).send("Lesson not found");
        res.status(200).send(lesson);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateLesson = async (req, res) => {
    const { error, value } = validateLesson(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const lesson = await Lesson.findByPk(req.params.id);
        if (!lesson) return res.status(404).send("Lesson not found");

        const offering = await CourseOffering.findByPk(value.offering_id);
        if (!offering) return res.status(404).send("Course offering not found");

        if (value.room_id) {
            const room = await Room.findByPk(value.room_id);
            if (!room) return res.status(404).send("Room not found");
        }

        await lesson.update(value);
        res.status(200).send(lesson);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findByPk(req.params.id);
        if (!lesson) return res.status(404).send("Lesson not found");
        const lessonData = lesson.toJSON();
        await lesson.destroy();
        res.status(200).send(lessonData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchLessons = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const lessons = await findAllWithPagination(Lesson, {
            where: {
                [Op.or]: [
                    { topic: { [Op.iLike]: `%${query}%` } },
                    { lesson_type: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: lessonInclude
        }, req);
        res.status(200).send(lessons);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
