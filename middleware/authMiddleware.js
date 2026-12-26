const jwt = require("jsonwebtoken");
const { User } = require("../model");
const { getJwtSecret } = require("../config/jwt");

const getBearerToken = (req) => {
    const header = req.headers.authorization || "";
    if (!header.startsWith("Bearer ")) return null;
    return header.slice(7).trim() || null;
};

const loadTokenUser = async (token) => {
    try {
        const decoded = jwt.verify(token, getJwtSecret());
        const user = await User.findByPk(decoded.id);
        return user ? { user } : { invalid: true };
    } catch (error) {
        if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError" || error.name === "NotBeforeError") {
            return { invalid: true };
        }
        return { error };
    }
};

const authenticateWith = (required) => async (req, res, next) => {
    const token = getBearerToken(req);
    if (!token) {
        if (required) return res.status(401).send("Authentication required");
        return next();
    }

    try {
        const result = await loadTokenUser(token);
        if (result.error) return next(result.error);
        if (result.invalid) return res.status(401).send("Invalid or expired token");
        req.user = result.user;
        return next();
    } catch (error) {
        return next(error);
    }
};

const authenticate = authenticateWith(true);
const optionalAuthenticate = authenticateWith(false);

const authorize = (...roles) => {
    return (req, res, next) => {
        if (!req.user) return res.status(401).send("Authentication required");
        if (!roles.includes(req.user.role)) {
            return res.status(403).send("Forbidden: insufficient role");
        }
        next();
    };
};

module.exports = { authenticate, optionalAuthenticate, authorize };
