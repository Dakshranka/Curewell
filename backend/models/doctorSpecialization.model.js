module.exports = (sequelize, DataTypes) => {
  const DoctorSpecialization = sequelize.define(
    "DoctorSpecialization",
    {
      doctorId: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        references: {
          model: "doctors",
          key: "doctorId"
        }
      },
      specializationCode: {
        type: DataTypes.CHAR(3),
        primaryKey: true,
        allowNull: false,
        references: {
          model: "specializations",
          key: "specializationCode"
        }
      },
      specializationDate: {
        type: DataTypes.DATEONLY,
        allowNull: true
      }
    },
    {
      tableName: "doctor_specializations",
      timestamps: false
    }
  );

  return DoctorSpecialization;
};
