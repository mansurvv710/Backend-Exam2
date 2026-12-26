module.exports = (sequelize, DataTypes) => {
    const Assignment = sequelize.define("Assignment", {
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
        title: {
            type: DataTypes.STRING(150),
            allowNull: false
        },
        description: {
            type: DataTypes.TEXT,
            allowNull: true
        },
        deadline: {
            type: DataTypes.DATE,
            allowNull: false
        },
        max_score: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    }, {
        tableName: "assignments",
        timestamps: false,
        indexes: [
            { fields: ["offering_id"] }
        ]
    });

    Assignment.associate = (models) => {
        Assignment.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering",
            onDelete: "RESTRICT"
        });
        Assignment.hasMany(models.Submission, {
            foreignKey: "assignment_id",
            as: "submissions",
            onDelete: "RESTRICT"
        });
    };

    return Assignment;
};
