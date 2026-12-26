module.exports = (sequelize, DataTypes) => {
    const Schedule = sequelize.define("Schedule", {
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
        room_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "rooms",
                key: "id"
            }
        },
        week_day: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        start_time: {
            type: DataTypes.TIME,
            allowNull: false
        },
        end_time: {
            type: DataTypes.TIME,
            allowNull: false
        }
    }, {
        tableName: "schedules",
        timestamps: false,
        indexes: [
            { fields: ["offering_id"] },
            { fields: ["room_id"] }
        ]
    });

    Schedule.associate = (models) => {
        Schedule.belongsTo(models.CourseOffering, {
            foreignKey: "offering_id",
            as: "offering",
            onDelete: "RESTRICT"
        });
        Schedule.belongsTo(models.Room, {
            foreignKey: "room_id",
            as: "room",
            onDelete: "RESTRICT"
        });
    };

    return Schedule;
};
