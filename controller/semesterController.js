const { Semester } = require("../model");
const { validateSemester } = require("../validation/semesterValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

exports.createSemester = async (req, res) => {
    const { error, value } = validateSemester(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const semester = await Semester.create(value);
        res.status(201).send(semester);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getSemesters = async (req, res) => {
    try {
        const semesters = await findAllWithPagination(Semester, {}, req);
        res.status(200).send(semesters);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getSemesterById = async (req, res) => {
    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");
        res.status(200).send(semester);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateSemester = async (req, res) => {
    const { error, value } = validateSemester(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");

        await semester.update(value);
        res.status(200).send(semester);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteSemester = async (req, res) => {
    try {
        const semester = await Semester.findByPk(req.params.id);
        if (!semester) return res.status(404).send("Semester not found");
        const semesterData = semester.toJSON();
        await semester.destroy();
        res.status(200).send(semesterData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchSemesters = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const semesters = await findAllWithPagination(Semester, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }, req);
        res.status(200).send(semesters);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
