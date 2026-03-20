const { Op } = require("sequelize");
const {
  sequelize,
  Doctor,
  Specialization,
  DoctorSpecialization
} = require("../models");

const getCurrentDate = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const validateDoctorName = (doctorName) => {
  if (!doctorName || typeof doctorName !== "string" || !doctorName.trim()) {
    const error = new Error("doctorName is required");
    error.statusCode = 400;
    throw error;
  }

  return doctorName.trim();
};

const normalizeSpecializationCodes = (specializations) => {
  if (typeof specializations === "undefined") {
    return null;
  }

  if (!Array.isArray(specializations) || specializations.length === 0) {
    const error = new Error("specializations must be a non-empty array");
    error.statusCode = 400;
    throw error;
  }

  const normalizedCodes = specializations.map((code) =>
    typeof code === "string" ? code.trim().toUpperCase() : ""
  );

  if (normalizedCodes.some((code) => !code)) {
    const error = new Error("specializations must contain valid codes");
    error.statusCode = 400;
    throw error;
  }

  if (new Set(normalizedCodes).size !== normalizedCodes.length) {
    const error = new Error("Duplicate specialization codes are not allowed");
    error.statusCode = 400;
    throw error;
  }

  return normalizedCodes;
};

const validateSpecializationCodesExist = async (codes, transaction) => {
  const specializations = await Specialization.findAll({
    where: {
      specializationCode: {
        [Op.in]: codes
      }
    },
    attributes: ["specializationCode"],
    transaction
  });

  const existingCodes = new Set(
    specializations.map((item) => item.specializationCode)
  );
  const missingCodes = codes.filter((code) => !existingCodes.has(code));

  if (missingCodes.length > 0) {
    const error = new Error(
      `Invalid specialization code(s): ${missingCodes.join(", ")}`
    );
    error.statusCode = 400;
    throw error;
  }
};

const doctorIncludeConfig = [
  {
    model: Specialization,
    as: "specializations",
    attributes: ["specializationCode", "specializationName"],
    through: { attributes: ["specializationDate"] }
  }
];

const getAllDoctors = async (req, res, next) => {
  try {
    const doctors = await Doctor.findAll({
      include: doctorIncludeConfig
    });

    res.status(200).json({
      success: true,
      count: doctors.length,
      data: doctors
    });
  } catch (error) {
    next(error);
  }
};

const createDoctor = async (req, res, next) => {
  try {
    const { doctorName, specializations } = req.body;
    const normalizedDoctorName = validateDoctorName(doctorName);
    const specializationCodes = normalizeSpecializationCodes(specializations);

    const doctor = await sequelize.transaction(async (transaction) => {
      const createdDoctor = await Doctor.create(
        { doctorName: normalizedDoctorName },
        { transaction }
      );

      if (specializationCodes) {
        await validateSpecializationCodesExist(specializationCodes, transaction);

        await DoctorSpecialization.bulkCreate(
          specializationCodes.map((specializationCode) => ({
            doctorId: createdDoctor.doctorId,
            specializationCode,
            specializationDate: getCurrentDate()
          })),
          { transaction }
        );
      }

      return Doctor.findByPk(createdDoctor.doctorId, {
        include: doctorIncludeConfig,
        transaction
      });
    });

    res.status(201).json({
      success: true,
      message: "Doctor created successfully",
      data: doctor
    });
  } catch (error) {
    next(error);
  }
};

const updateDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { doctorName, specializations } = req.body;
    const normalizedDoctorName = validateDoctorName(doctorName);
    const specializationCodes = normalizeSpecializationCodes(specializations);

    const doctor = await sequelize.transaction(async (transaction) => {
      const existingDoctor = await Doctor.findByPk(id, { transaction });

      if (!existingDoctor) {
        const error = new Error("Doctor not found");
        error.statusCode = 404;
        throw error;
      }

      existingDoctor.doctorName = normalizedDoctorName;
      await existingDoctor.save({ transaction });

      if (specializationCodes) {
        await validateSpecializationCodesExist(specializationCodes, transaction);

        await DoctorSpecialization.destroy({
          where: { doctorId: existingDoctor.doctorId },
          transaction
        });

        await DoctorSpecialization.bulkCreate(
          specializationCodes.map((specializationCode) => ({
            doctorId: existingDoctor.doctorId,
            specializationCode,
            specializationDate: getCurrentDate()
          })),
          { transaction }
        );
      }

      return Doctor.findByPk(existingDoctor.doctorId, {
        include: doctorIncludeConfig,
        transaction
      });
    });

    res.status(200).json({
      success: true,
      message: "Doctor updated successfully",
      data: doctor
    });
  } catch (error) {
    next(error);
  }
};

const deleteDoctor = async (req, res, next) => {
  try {
    const { id } = req.params;

    const doctor = await Doctor.findByPk(id);

    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    await doctor.destroy();

    res.status(200).json({
      success: true,
      message: "Doctor deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

const assignDoctorSpecialization = async (req, res, next) => {
  try {
    const { id } = req.params;
    const specializationCode = String(req.body?.specializationCode || "")
      .trim()
      .toUpperCase();

    if (!specializationCode) {
      const error = new Error("specializationCode is required");
      error.statusCode = 400;
      throw error;
    }

    const doctor = await Doctor.findByPk(id);

    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 404;
      throw error;
    }

    const specialization = await Specialization.findByPk(specializationCode);

    if (!specialization) {
      const error = new Error("Specialization not found");
      error.statusCode = 404;
      throw error;
    }

    const existingMapping = await DoctorSpecialization.findOne({
      where: {
        doctorId: doctor.doctorId,
        specializationCode
      }
    });

    if (existingMapping) {
      const error = new Error("Doctor specialization already assigned");
      error.statusCode = 400;
      throw error;
    }

    const mapping = await DoctorSpecialization.create({
      doctorId: doctor.doctorId,
      specializationCode,
      specializationDate: getCurrentDate()
    });

    res.status(201).json({
      success: true,
      message: "Doctor specialization assigned successfully",
      data: mapping
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllDoctors,
  createDoctor,
  updateDoctor,
  deleteDoctor,
  assignDoctorSpecialization
};
