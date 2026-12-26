module.exports = (sequelize, DataTypes) => {
    const Group = sequelize.define("Group", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        program_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "programs",
                key: "id"
            }
        },
        curator_id: {
            type: DataTypes.INTEGER,
            allowNull: true,
            references: {
                model: "teachers",
                key: "id"
            }
        },
        name: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        start_year: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        language: {
            type: DataTypes.STRING(20),
            allowNull: false
        }
    }, {
        tableName: "groups",
        timestamps: false,
        indexes: [
            { fields: ["program_id"] },
            { fields: ["curator_id"] }
        ]
    });

    Group.associate = (models) => {
        Group.belongsTo(models.Program, {
            foreignKey: "program_id",
            as: "program",
            onDelete: "RESTRICT"
        });
        Group.belongsTo(models.Teacher, {
            foreignKey: "curator_id",
            as: "curator",
            onDelete: "RESTRICT"
        });
        Group.hasMany(models.Student, {
            foreignKey: "group_id",
            as: "students",
            onDelete: "RESTRICT"
        });
    };

    return Group;
};
