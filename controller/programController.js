const { Program, Department } = require("../model");
const { validateProgram } = require("../validation/programValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const programInclude = [
    { model: Department, as: "department" }
];

exports.createProgram = async (req, res) => {
    const { error, value } = validateProgram(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        const program = await Program.create(value);
        res.status(201).send(program);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getPrograms = async (req, res) => {
    try {
        const programs = await findAllWithPagination(Program, { include: programInclude }, req);
        res.status(200).send(programs);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getProgramById = async (req, res) => {
    try {
        const program = await Program.findByPk(req.params.id, { include: programInclude });
        if (!program) return res.status(404).send("Program not found");
        res.status(200).send(program);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateProgram = async (req, res) => {
    const { error, value } = validateProgram(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const program = await Program.findByPk(req.params.id);
        if (!program) return res.status(404).send("Program not found");

        const department = await Department.findByPk(value.department_id);
        if (!department) return res.status(404).send("Department not found");

        await program.update(value);
        res.status(200).send(program);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteProgram = async (req, res) => {
    try {
        const program = await Program.findByPk(req.params.id);
        if (!program) return res.status(404).send("Program not found");
        const programData = program.toJSON();
        await program.destroy();
        res.status(200).send(programData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchPrograms = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const programs = await findAllWithPagination(Program, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { degree_level: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: programInclude
        }, req);
        res.status(200).send(programs);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
