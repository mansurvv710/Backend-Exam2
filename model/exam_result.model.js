module.exports = (sequelize, DataTypes) => {
    const ExamResult = sequelize.define("ExamResult", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        exam_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "exams",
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
        score: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        is_retake: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        }
    }, {
        tableName: "exam_results",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["exam_id", "student_id", "is_retake"] },
            { fields: ["student_id"] }
        ]
    });

    ExamResult.associate = (models) => {
        ExamResult.belongsTo(models.Exam, {
            foreignKey: "exam_id",
            as: "exam",
            onDelete: "RESTRICT"
        });
        ExamResult.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
    };

    return ExamResult;
};
