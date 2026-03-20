module.exports = (sequelize, DataTypes) => {
  const Surgery = sequelize.define(
    "Surgery",
    {
      surgeryId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      doctorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "doctors",
          key: "doctorId"
        }
      },
      surgeryDate: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "surgeryDate is required"
          }
        }
      },
      startTime: {
        type: DataTypes.TIME,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "startTime is required"
          }
        }
      },
      endTime: {
        type: DataTypes.TIME,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "endTime is required"
          }
        }
      },
      surgeryCategory: {
        type: DataTypes.CHAR(3),
        allowNull: false,
        references: {
          model: "specializations",
          key: "specializationCode"
        }
      }
    },
    {
      tableName: "surgeries",
      initialAutoIncrement: 5000,
      timestamps: false
    }
  );

  return Surgery;
};
