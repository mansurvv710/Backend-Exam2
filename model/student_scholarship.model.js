module.exports = (sequelize, DataTypes) => {
    const StudentScholarship = sequelize.define("StudentScholarship", {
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
        scholarship_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "scholarships",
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
        awarded_at: {
            type: DataTypes.DATEONLY,
            allowNull: false
        }
    }, {
        tableName: "student_scholarships",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["student_id", "scholarship_id", "semester_id"] },
            { fields: ["scholarship_id"] },
            { fields: ["semester_id"] }
        ]
    });

    StudentScholarship.associate = (models) => {
        StudentScholarship.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
        StudentScholarship.belongsTo(models.Scholarship, {
            foreignKey: "scholarship_id",
            as: "scholarship",
            onDelete: "RESTRICT"
        });
        StudentScholarship.belongsTo(models.Semester, {
            foreignKey: "semester_id",
            as: "semester",
            onDelete: "RESTRICT"
        });
    };

    return StudentScholarship;
};
