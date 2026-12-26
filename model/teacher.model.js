module.exports = (sequelize, DataTypes) => {
    const Teacher = sequelize.define("Teacher", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        department_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "departments",
                key: "id"
            }
        },
        supervisor_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "teachers",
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
        academic_degree: {
            type: DataTypes.STRING(30),
            allowNull: true
        },
        email: {
            type: DataTypes.STRING(120),
            allowNull: false
        },
        phone_number: {
            type: DataTypes.STRING(20),
            allowNull: true
        },
        hire_date: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        salary: {
            type: DataTypes.DECIMAL(12, 2),
            allowNull: false
        }
    }, {
        tableName: "teachers",
        timestamps: false,
        indexes: [
            { name: "teachers_email_unique", unique: true, fields: ["email"] },
            { fields: ["department_id"] },
            { fields: ["supervisor_id"] }
        ]
    });

    Teacher.associate = (models) => {
        Teacher.belongsTo(models.Department, {
            foreignKey: "department_id",
            as: "department",
            onDelete: "RESTRICT"
        });
        Teacher.belongsTo(models.Teacher, {
            foreignKey: "supervisor_id",
            as: "supervisor",
            onDelete: "RESTRICT"
        });
        Teacher.hasMany(models.Teacher, {
            foreignKey: "supervisor_id",
            as: "subordinates",
            onDelete: "RESTRICT"
        });
        Teacher.hasMany(models.Group, {
            foreignKey: "curator_id",
            as: "curated_groups",
            onDelete: "RESTRICT"
        });
        Teacher.hasMany(models.CourseOffering, {
            foreignKey: "teacher_id",
            as: "course_offerings",
            onDelete: "RESTRICT"
        });
    };

    return Teacher;
};
