module.exports = (sequelize, DataTypes) => {
    const Department = sequelize.define("Department", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        faculty_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "faculties",
                key: "id"
            }
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false
        },
        phone_number: {
            type: DataTypes.STRING(20),
            allowNull: true
        }
    }, {
        tableName: "departments",
        timestamps: false,
        indexes: [
            { fields: ["faculty_id"] }
        ]
    });

    Department.associate = (models) => {
        Department.belongsTo(models.Faculty, {
            foreignKey: "faculty_id",
            as: "faculty",
            onDelete: "RESTRICT"
        });
        Department.hasMany(models.Program, {
            foreignKey: "department_id",
            as: "programs",
            onDelete: "RESTRICT"
        });
        Department.hasMany(models.Teacher, {
            foreignKey: "department_id",
            as: "teachers",
            onDelete: "RESTRICT"
        });
        Department.hasMany(models.Course, {
            foreignKey: "department_id",
            as: "courses",
            onDelete: "RESTRICT"
        });
    };

    return Department;
};
