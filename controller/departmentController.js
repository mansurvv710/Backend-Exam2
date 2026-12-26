const { Department, Faculty } = require("../model");
const { validateDepartment } = require("../validation/departmentValidation");
const { Op } = require("sequelize");
const { findAllWithPagination } = require("../utils/pagination");
const { isForeignKeyError } = require("../utils/errors");

const departmentInclude = [
    { model: Faculty, as: "faculty" }
];

exports.createDepartment = async (req, res) => {
    const { error, value } = validateDepartment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const faculty = await Faculty.findByPk(value.faculty_id);
        if (!faculty) return res.status(404).send("Faculty not found");

        const department = await Department.create(value);
        res.status(201).send(department);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getDepartments = async (req, res) => {
    try {
        const departments = await findAllWithPagination(Department, { include: departmentInclude }, req);
        res.status(200).send(departments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getDepartmentById = async (req, res) => {
    try {
        const department = await Department.findByPk(req.params.id, { include: departmentInclude });
        if (!department) return res.status(404).send("Department not found");
        res.status(200).send(department);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.updateDepartment = async (req, res) => {
    const { error, value } = validateDepartment(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const department = await Department.findByPk(req.params.id);
        if (!department) return res.status(404).send("Department not found");

        const faculty = await Faculty.findByPk(value.faculty_id);
        if (!faculty) return res.status(404).send("Faculty not found");

        await department.update(value);
        res.status(200).send(department);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.deleteDepartment = async (req, res) => {
    try {
        const department = await Department.findByPk(req.params.id);
        if (!department) return res.status(404).send("Department not found");
        const departmentData = department.toJSON();
        await department.destroy();
        res.status(200).send(departmentData);
    } catch (error) {
        if (isForeignKeyError(error)) {
            return res.status(409).send("Cannot delete: related records exist");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.searchDepartments = async (req, res) => {
    const { query } = req.query;
    if (!query) return res.status(400).send("Search query is required");

    try {
        const departments = await findAllWithPagination(Department, {
            where: {
                [Op.or]: [
                    { name: { [Op.iLike]: `%${query}%` } },
                    { phone_number: { [Op.iLike]: `%${query}%` } }
                ]
            },
            include: departmentInclude
        }, req);
        res.status(200).send(departments);
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};
