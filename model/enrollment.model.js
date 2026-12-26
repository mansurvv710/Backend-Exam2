module.exports = (sequelize, DataTypes) => {
    const Enrollment = sequelize.define("Enrollment", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        student_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "students",
                key: "id"
            }
        },
        offering_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "course_offerings",
                key: "id"
            }
        },
        enrolled_at: {
            type: DataTypes.DATE,
            allowNull: false
        },
        final_grade: {
            type: DataTypes.INTEGER,
            allowNull: true
        }
    }, {
        tableName: "enrollments",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["student_id", "offering_id"] },
            { fields: ["offering_id"] }
        ]
    });

    Enrollment.associate = (models) => {
        Enrollment.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
        Enrollment.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering",
            onDelete: "RESTRICT"
        });
    };

    return Enrollment;
};
