const { Faculty } = require("../model");
const { validateFaculty } = require("../validation/facultyValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

exports.createFaculty = async (req, res) => {
    const { error, value } = validateFaculty(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.create(value);
        res.status(201).send(faculty);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getFaculties = async (req, res) => {
    try {
        const faculties = await findAllWithPagination(Faculty, {}, req);
        res.status(200).send(faculties);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getFacultyById = async (req, res) => {
    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");
        res.status(200).send(faculty);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateFaculty = async (req, res) => {
    const { error, value } = validateFaculty(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");

        await faculty.update(value);
        res.status(200).send(faculty);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteFaculty = async (req, res) => {
    try {
        const faculty = await Faculty.findByPk(req.params.id);
        if (!faculty) return res.status(404).send("Faculty not found");
        const facultyData = faculty.toJSON();
        await faculty.destroy();
        res.status(200).send(facultyData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchFaculties = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const faculties = await findAllWithPagination(Faculty, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { dean_name: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }, req);
        res.status(200).send(faculties);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
