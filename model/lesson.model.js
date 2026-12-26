module.exports = (sequelize, DataTypes) => {
    const Lesson = sequelize.define("Lesson", {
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
            allowNull: true,
            references: {
                model: "rooms",
                key: "id"
            }
        },
        lesson_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        topic: {
            type: DataTypes.STRING(200),
            allowNull: false
        },
        lesson_type: {
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }, {
        tableName: "lessons",
        timestamps: false,
        indexes: [
            { fields: ["offering_id"] },
            { fields: ["room_id"] }
        ]
    });

    Lesson.associate = (models) => {
        Lesson.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering",
            onDelete: "RESTRICT"
        });
        Lesson.belongsTo(models.Room, {
            foreignKey: "room_id",
            as: "room",
            onDelete: "RESTRICT"
        });
        Lesson.hasMany(models.Attendance, {
            foreignKey: "lesson_id",
            as: "attendances",
            onDelete: "RESTRICT"
        });
    };

    return Lesson;
};
