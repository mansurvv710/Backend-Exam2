module.exports = (sequelize, DataTypes) => {
    const Room = sequelize.define("Room", {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        building_id: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "buildings",
                key: "id"
            }
        },
        room_number: {
            type: DataTypes.STRING(10),
            allowNull: false
        },
        capacity: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        room_type: {
            type: DataTypes.STRING(20),
            allowNull: false
        },
        has_projector: {
            type: DataTypes.BOOLEAN,
            allowNull: false
        }
    }, {
        tableName: "rooms",
        timestamps: false,
        indexes: [
            { fields: ["building_id"] }
        ]
    });

    Room.associate = (models) => {
        Room.belongsTo(models.Building, {
            foreignKey: "building_id",
            as: "building",
            onDelete: "RESTRICT"
        });
        Room.hasMany(models.Schedule, {
            foreignKey: "room_id",
            as: "schedules",
            onDelete: "RESTRICT"
        });
        Room.hasMany(models.Lesson, {
            foreignKey: "room_id",
            as: "lessons",
            onDelete: "RESTRICT"
        });
        Room.hasMany(models.Exam, {
            foreignKey: "room_id",
            as: "exams",
            onDelete: "RESTRICT"
        });
    };

    return Room;
};
