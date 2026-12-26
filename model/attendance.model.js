module.exports = (sequelize, DataTypes) => {
    const Attendance = sequelize.define("Attendance", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        lesson_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "lessons",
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
        is_present: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        },
        reason: {
            type: DataTypes.STRING(150),
            allowNull: true
        }
    }, {
        // Kept singular because the ERD names this table "attendance" (not "attendances").
        tableName: "attendance",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["lesson_id", "student_id"] },
            { fields: ["student_id"] }
        ]
    });

    Attendance.associate = (models) => {
        Attendance.belongsTo(models.Lesson, {
            foreignKey: "lesson_id",
            as: "lesson",
            onDelete: "RESTRICT"
        });
        Attendance.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
    };

    return Attendance;
};
