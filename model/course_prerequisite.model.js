module.exports = (sequelize, DataTypes) => {
    const CoursePrerequisite = sequelize.define("CoursePrerequisite", {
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
        prerequisite_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "courses",
                key: "id"
            }
        }
    }, {
        tableName: "course_prerequisites",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["course_id", "prerequisite_id"] },
            { fields: ["prerequisite_id"] }
        ]
    });

    CoursePrerequisite.associate = (models) => {
        CoursePrerequisite.belongsTo(models.Course, {
            foreignKey: "course_id",
            as: "course",
            onDelete: "RESTRICT"
        });
        CoursePrerequisite.belongsTo(models.Course, {
            foreignKey: "prerequisite_id",
            as: "prerequisite",
            onDelete: "RESTRICT"
        });
    };

    return CoursePrerequisite;
};
