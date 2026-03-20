module.exports = (sequelize, DataTypes) => {
  const Specialization = sequelize.define(
    "Specialization",
    {
      specializationCode: {
        type: DataTypes.CHAR(3),
        primaryKey: true,
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "specializationCode is required"
          },
          len: {
            args: [3, 3],
            msg: "specializationCode must be 3 characters"
          }
        }
      },
      specializationName: {
        type: DataTypes.STRING(120),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "specializationName is required"
          }
        }
      }
    },
    {
      tableName: "specializations",
      timestamps: false
    }
  );

  return Specialization;
};
