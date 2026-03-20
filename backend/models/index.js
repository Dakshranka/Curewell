const { DataTypes } = require("sequelize");
const { sequelize } = require("../config/db");

const DoctorModel = require("./doctor.model");
const SpecializationModel = require("./specialization.model");
const DoctorSpecializationModel = require("./doctorSpecialization.model");
const SurgeryModel = require("./surgery.model");

const Doctor = DoctorModel(sequelize, DataTypes);
const Specialization = SpecializationModel(sequelize, DataTypes);
const DoctorSpecialization = DoctorSpecializationModel(sequelize, DataTypes);
const Surgery = SurgeryModel(sequelize, DataTypes);

Doctor.belongsToMany(Specialization, {
  through: DoctorSpecialization,
  foreignKey: "doctorId",
  otherKey: "specializationCode",
  as: "specializations"
});

Specialization.belongsToMany(Doctor, {
  through: DoctorSpecialization,
  foreignKey: "specializationCode",
  otherKey: "doctorId",
  as: "doctors"
});

Doctor.hasMany(Surgery, {
  foreignKey: "doctorId",
  as: "surgeries",
  onDelete: "CASCADE"
});

Surgery.belongsTo(Doctor, {
  foreignKey: "doctorId",
  as: "doctor"
});

Specialization.hasMany(Surgery, {
  foreignKey: "surgeryCategory",
  sourceKey: "specializationCode",
  as: "surgeriesByCategory"
});

Surgery.belongsTo(Specialization, {
  foreignKey: "surgeryCategory",
  targetKey: "specializationCode",
  as: "specialization"
});

module.exports = {
  sequelize,
  Doctor,
  Specialization,
  DoctorSpecialization,
  Surgery
};
