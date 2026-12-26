module.exports = (sequelize, DataTypes) => {
    const Submission = sequelize.define("Submission", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        assignment_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "assignments",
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
        submitted_at: {
            type: DataTypes.DATE,
            allowNull: false
        },
        file_url: {
            type: DataTypes.STRING(255),
            allowNull: true
        },
        score: {
            type: DataTypes.INTEGER,
            allowNull: true
        }
    }, {
        tableName: "submissions",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["assignment_id", "student_id"] },
            { fields: ["student_id"] }
        ]
    });

    Submission.associate = (models) => {
        Submission.belongsTo(models.Assignment, {
            foreignKey: "assignment_id",
            as: "assignment",
            onDelete: "RESTRICT"
        });
        Submission.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
    };

    return Submission;
};
