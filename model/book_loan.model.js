module.exports = (sequelize, DataTypes) => {
    const BookLoan = sequelize.define("BookLoan", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        book_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "library_books",
                key: "id"
            }
        },
        student_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "students",
                key: "id"
            }
        },
        borrowed_at: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        due_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        returned_at: {
            type: DataTypes.DATEONLY,
            allowNull: true
        }
    }, {
        tableName: "book_loans",
        timestamps: false,
        indexes: [
            { fields: ["book_id"] },
            { fields: ["student_id"] }
        ]
    });

    BookLoan.associate = (models) => {
        BookLoan.belongsTo(models.LibraryBook, {
            foreignKey: "book_id",
            as: "book",
            onDelete: "RESTRICT"
        });
        BookLoan.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
    };

    return BookLoan;
};
