module.exports = (sequelize, DataTypes) => {
    const Exam = sequelize.define("Exam", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        offering_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "course_offerings",
                key: "id"
            }
        },
        room_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "rooms",
                key: "id"
            }
        },
        exam_type: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        exam_date: {
            type: DataTypes.DATE,
            allowNull: false
        },
        max_score: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "exams",
        timestamps: false,
        indexes: [
            { fields: ["offering_id"] },
            { fields: ["room_id"] }
        ]
    });

    Exam.associate = (models) => {
        Exam.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering",
            onDelete: "RESTRICT"
        });
        Exam.belongsTo(models.Room, {
            foreignKey: "room_id",
            as: "room",
            onDelete: "RESTRICT"
        });
        Exam.hasMany(models.ExamResult, {
            foreignKey: "exam_id",
            as: "exam_results",
            onDelete: "RESTRICT"
        });
    };

    return Exam;
};
