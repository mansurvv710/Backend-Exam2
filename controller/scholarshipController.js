const { Scholarship } = require("../model");
const { validateScholarship } = require("../validation/scholarshipValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

exports.createScholarship = async (req, res) => {
    const { error, value } = validateScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const scholarship = await Scholarship.create(value);
        res.status(201).send(scholarship);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getScholarships = async (req, res) => {
    try {
        const scholarships = await findAllWithPagination(Scholarship, {}, req);
        res.status(200).send(scholarships);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getScholarshipById = async (req, res) => {
    try {
        const scholarship = await Scholarship.findByPk(req.params.id);
        if (!scholarship) return res.status(404).send("Scholarship not found");
        res.status(200).send(scholarship);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateScholarship = async (req, res) => {
    const { error, value } = validateScholarship(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const scholarship = await Scholarship.findByPk(req.params.id);
        if (!scholarship) return res.status(404).send("Scholarship not found");

        await scholarship.update(value);
        res.status(200).send(scholarship);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteScholarship = async (req, res) => {
    try {
        const scholarship = await Scholarship.findByPk(req.params.id);
        if (!scholarship) return res.status(404).send("Scholarship not found");
        const scholarshipData = scholarship.toJSON();
        await scholarship.destroy();
        res.status(200).send(scholarshipData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchScholarships = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const scholarships = await findAllWithPagination(Scholarship, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } }
                ]
            }
        }, req);
        res.status(200).send(scholarships);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
