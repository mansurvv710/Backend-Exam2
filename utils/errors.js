const { ForeignKeyConstraintError } = require("sequelize");

// Sequelize wraps 23503 (FK violation) in ForeignKeyConstraintError, while 23001 (RESTRICT) stays a plain DB error.
const isForeignKeyError = (error) => {
    return error instanceof ForeignKeyConstraintError ||
        Boolean(error.parent && ["23001", "23503"].includes(error.parent.code));
};

module.exports = { isForeignKeyError };
