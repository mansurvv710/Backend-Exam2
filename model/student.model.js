module.exports = (sequelize, DataTypes) => {
    const Student = sequelize.define("Student", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        group_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "groups",
                key: "id"
            }
        },
        first_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        last_name: {
            type: DataTypes.STRING(50),
            allowNull: false
        },
        birth_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        gender: {
            type: DataTypes.STRING(10),
            allowNull: false
        },
        email: {
            type: DataTypes.STRING(120),
            allowNull: true
        },
        phone_number: {
            type: DataTypes.STRING(20),
            allowNull: true
        },
        enrolled_at: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        status: {
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }, {
        tableName: "students",
        timestamps: false,
        indexes: [
            { fields: ["group_id"] }
        ]
    });

    Student.associate = (models) => {
        Student.belongsTo(models.Group, {
            foreignKey: "group_id",
            as: "group",
            onDelete: "RESTRICT"
        });
        Student.hasOne(models.StudentProfile, {
            foreignKey: "student_id",
            as: "student_profile",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.StudentParent, {
            foreignKey: "student_id",
            as: "student_parents",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.Enrollment, {
            foreignKey: "student_id",
            as: "enrollments",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.Attendance, {
            foreignKey: "student_id",
            as: "attendances",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.Submission, {
            foreignKey: "student_id",
            as: "submissions",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.ExamResult, {
            foreignKey: "student_id",
            as: "exam_results",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.StudentScholarship, {
            foreignKey: "student_id",
            as: "student_scholarships",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.TuitionPayment, {
            foreignKey: "student_id",
            as: "tuition_payments",
            onDelete: "RESTRICT"
        });
        Student.hasMany(models.BookLoan, {
            foreignKey: "student_id",
            as: "book_loans",
            onDelete: "RESTRICT"
        });
    };

    return Student;
};
