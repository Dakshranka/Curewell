const { Specialization, Doctor } = require("../models");

const getAllSpecializations = async (req, res, next) => {
  try {
    const specializations = await Specialization.findAll({
      order: [["specializationCode", "ASC"]]
    });

    res.status(200).json({
      success: true,
      count: specializations.length,
      data: specializations
    });
  } catch (error) {
    next(error);
  }
};

const getDoctorsBySpecialization = async (req, res, next) => {
  try {
    const specializationCode = String(req.params.code || "").trim().toUpperCase();

    const specialization = await Specialization.findByPk(specializationCode, {
      include: [
        {
          model: Doctor,
          as: "doctors",
          attributes: ["doctorId", "doctorName"],
          through: { attributes: [] }
        }
      ]
    });

    if (!specialization) {
      const error = new Error("Specialization not found");
      error.statusCode = 404;
      throw error;
    }

    res.status(200).json(specialization.doctors || []);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllSpecializations,
  getDoctorsBySpecialization
};
