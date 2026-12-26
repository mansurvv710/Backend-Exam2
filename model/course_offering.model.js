module.exports = (sequelize, DataTypes) => {
    const CourseOffering = sequelize.define("CourseOffering", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        course_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "courses",
                key: "id"
            }
        },
        semester_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "semesters",
                key: "id"
            }
        },
        teacher_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "teachers",
                key: "id"
            }
        },
        max_students: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "course_offerings",
        timestamps: false,
        indexes: [
            { fields: ["course_id"] },
            { fields: ["semester_id"] },
            { fields: ["teacher_id"] }
        ]
    });

    CourseOffering.associate = (models) => {
        CourseOffering.belongsTo(models.Course, {
            foreignKey: "course_id",
            as: "course",
            onDelete: "RESTRICT"
        });
        CourseOffering.belongsTo(models.Semester, {
            foreignKey: "semester_id",
            as: "semester",
            onDelete: "RESTRICT"
        });
        CourseOffering.belongsTo(models.Teacher, {
            foreignKey: "teacher_id",
            as: "teacher",
            onDelete: "RESTRICT"
        });
        CourseOffering.hasMany(models.Enrollment, {
            foreignKey: "offering_id",
            as: "enrollments",
            onDelete: "RESTRICT"
        });
        CourseOffering.hasMany(models.Schedule, {
            foreignKey: "offering_id",
            as: "schedules",
            onDelete: "RESTRICT"
        });
        CourseOffering.hasMany(models.Lesson, {
            foreignKey: "offering_id",
            as: "lessons",
            onDelete: "RESTRICT"
        });
        CourseOffering.hasMany(models.Assignment, {
            foreignKey: "offering_id",
            as: "assignments",
            onDelete: "RESTRICT"
        });
        CourseOffering.hasMany(models.Exam, {
            foreignKey: "offering_id",
            as: "exams",
            onDelete: "RESTRICT"
        });
    };

    return CourseOffering;
};
