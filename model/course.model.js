module.exports = (sequelize, DataTypes) => {
    const Course = sequelize.define("Course", {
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
        code: {
            type: DataTypes.STRING(15),
            allowNull: false
        },
        name: {
            type: DataTypes.STRING(120),
            allowNull: false
        },
        credits: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        }
    }, {
        tableName: "courses",
        timestamps: false,
        indexes: [
            { name: "courses_code_unique", unique: true, fields: ["code"] },
            { fields: ["department_id"] }
        ]
    });

    Course.associate = (models) => {
        Course.belongsTo(models.Department, {
            foreignKey: "department_id",
            as: "department",
            onDelete: "RESTRICT"
        });
        Course.hasMany(models.CourseOffering, {
            foreignKey: "course_id",
            as: "course_offerings",
            onDelete: "RESTRICT"
        });
        Course.hasMany(models.CoursePrerequisite, {
            foreignKey: "course_id",
            as: "course_prerequisites",
            onDelete: "RESTRICT"
        });
        Course.hasMany(models.CoursePrerequisite, {
            foreignKey: "prerequisite_id",
            as: "required_for",
            onDelete: "RESTRICT"
        });
    };

    return Course;
};
