module.exports = (sequelize, DataTypes) => {
    const StudentParent = sequelize.define("StudentParent", {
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
        parent_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "parents",
                key: "id"
            }
        },
        relation: {
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }, {
        tableName: "student_parents",
        timestamps: false,
        indexes: [
            { unique: true, fields: ["student_id", "parent_id"] },
            { fields: ["parent_id"] }
        ]
    });

    StudentParent.associate = (models) => {
        StudentParent.belongsTo(models.Student, {
            foreignKey: "student_id",
            as: "student",
            onDelete: "RESTRICT"
        });
        StudentParent.belongsTo(models.Parent, {
            foreignKey: "parent_id",
            as: "parent",
            onDelete: "RESTRICT"
        });
    };

    return StudentParent;
};
