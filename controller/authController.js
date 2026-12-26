const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { User, sequelize } = require("../model");
const { validateUserRegistration, validateUserLogin } = require("../validation/userValidation");
const { getJwtSecret } = require("../config/jwt");
const { UniqueConstraintError } = require("sequelize");

// Used when the email does not exist so bcrypt still runs (avoids timing enumeration).
const DUMMY_PASSWORD_HASH = "$2b$10$4IYFiWBWVtmJldrZTd6IKuQUDd7km3yRaNhVmoPSeUVRskMFGXV0y";

const createToken = (user) => {
    return jwt.sign(
        { id: user.id, role: user.role },
        getJwtSecret(),
        { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );
};

exports.registerUser = async (req, res) => {
    const { error, value } = validateUserRegistration(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const email = value.email.toLowerCase();
        const existingUser = await User.findOne({ where: { email } });
        if (existingUser) return res.status(409).send("Email already registered");

        const user = await sequelize.transaction(async (transaction) => {
            await sequelize.query("SELECT pg_advisory_xact_lock(728391045)", { transaction });
            const userCount = await User.count({ transaction });
            let role = "student";
            if (userCount === 0) {
                role = "admin";
            } else if (req.user && req.user.role === "admin" && value.role) {
                role = value.role;
            }

            return User.create({
                name: value.name,
                email,
                password: value.password,
                role
            }, { transaction });
        });

        res.status(201).send({ user, token: createToken(user) });
    } catch (error) {
        if (error instanceof UniqueConstraintError) {
            return res.status(409).send("Email already registered");
        }
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.loginUser = async (req, res) => {
    const { error, value } = validateUserLogin(req.body);
    if (error) return res.status(400).send(error.details[0].message);

    try {
        const user = await User.findOne({ where: { email: value.email.toLowerCase() } });
        const passwordMatches = await bcrypt.compare(value.password, user ? user.password : DUMMY_PASSWORD_HASH);
        if (!user || !passwordMatches) return res.status(401).send("Invalid email or password");

        res.status(200).send({ user, token: createToken(user) });
    } catch (error) {
        console.error(error);
        res.status(500).send("Internal server error");
    }
};

exports.getMe = async (req, res) => {
    res.status(200).send(req.user);
};
