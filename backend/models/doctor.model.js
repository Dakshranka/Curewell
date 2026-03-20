module.exports = (sequelize, DataTypes) => {
  const Doctor = sequelize.define(
    "Doctor",
    {
      doctorId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false
      },
      doctorName: {
        type: DataTypes.STRING(50),
        allowNull: false,
        validate: {
          notEmpty: {
            msg: "doctorName is required"
          }
        }
      }
    },
    {
      tableName: "doctors",
      initialAutoIncrement: 1001,
      timestamps: false
    }
  );

  return Doctor;
};
