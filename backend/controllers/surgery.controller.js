const {
  Surgery,
  Doctor,
  Specialization,
  DoctorSpecialization
} = require("../models");

const TIME_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)(:([0-5]\d))?$/;

const toMinutes = (timeValue) => {
  if (!timeValue || typeof timeValue !== "string") {
    return NaN;
  }

  const match = timeValue.match(TIME_PATTERN);

  if (!match) {
    return NaN;
  }

  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  return hours * 60 + minutes;
};

const getTodayDate = () => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
};

const getTodaysSurgeries = async (req, res, next) => {
  try {
    const today = getTodayDate();

    const surgeries = await Surgery.findAll({
      where: { surgeryDate: today },
      include: [
        {
          model: Doctor,
          as: "doctor",
          attributes: ["doctorId", "doctorName"]
        },
        {
          model: Specialization,
          as: "specialization",
          attributes: ["specializationCode", "specializationName"]
        }
      ],
      order: [["startTime", "ASC"]]
    });

    res.status(200).json({
      success: true,
      date: today,
      count: surgeries.length,
      data: surgeries
    });
  } catch (error) {
    next(error);
  }
};

const createSurgery = async (req, res, next) => {
  try {
    const { doctorId, surgeryDate, startTime, endTime, surgeryCategory } =
      req.body;

    if (!doctorId || !surgeryDate || !startTime || !endTime || !surgeryCategory) {
      const error = new Error(
        "doctorId, surgeryDate, startTime, endTime and surgeryCategory are required"
      );
      error.statusCode = 400;
      throw error;
    }

    const startMinutes = toMinutes(startTime);
    const endMinutes = toMinutes(endTime);

    if (Number.isNaN(startMinutes) || Number.isNaN(endMinutes)) {
      const error = new Error("Invalid time format. Use HH:mm or HH:mm:ss");
      error.statusCode = 400;
      throw error;
    }

    if (startMinutes >= endMinutes) {
      const error = new Error("startTime must be less than endTime");
      error.statusCode = 400;
      throw error;
    }

    const doctor = await Doctor.findByPk(doctorId);

    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 400;
      throw error;
    }

    const specializationCode = String(surgeryCategory).trim().toUpperCase();
    const specialization = await Specialization.findByPk(specializationCode);

    if (!specialization) {
      const error = new Error("Invalid surgeryCategory");
      error.statusCode = 400;
      throw error;
    }

    const doctorSpecialization = await DoctorSpecialization.findOne({
      where: {
        doctorId,
        specializationCode
      }
    });

    if (!doctorSpecialization) {
      const error = new Error(
        "Selected doctor is not assigned to the chosen surgery category"
      );
      error.statusCode = 400;
      throw error;
    }

    const surgery = await Surgery.create({
      doctorId,
      surgeryDate,
      startTime,
      endTime,
      surgeryCategory: specializationCode
    });

    res.status(201).json({
      success: true,
      message: "Surgery created successfully",
      data: surgery
    });
  } catch (error) {
    next(error);
  }
};

const updateSurgeryTiming = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { doctorId, surgeryDate, startTime, endTime, surgeryCategory } =
      req.body;

    const surgery = await Surgery.findByPk(id);

    if (!surgery) {
      const error = new Error("Surgery not found");
      error.statusCode = 404;
      throw error;
    }

    const nextDoctorId =
      typeof doctorId === "undefined" ? surgery.doctorId : Number(doctorId);
    const nextSurgeryDate = surgeryDate || surgery.surgeryDate;
    const nextStartTime = startTime || surgery.startTime;
    const nextEndTime = endTime || surgery.endTime;
    const nextCategory = String(
      typeof surgeryCategory === "undefined"
        ? surgery.surgeryCategory
        : surgeryCategory
    )
      .trim()
      .toUpperCase();

    if (
      !nextDoctorId ||
      !nextSurgeryDate ||
      !nextStartTime ||
      !nextEndTime ||
      !nextCategory
    ) {
      const error = new Error(
        "doctorId, surgeryDate, startTime, endTime and surgeryCategory are required"
      );
      error.statusCode = 400;
      throw error;
    }

    const startMinutes = toMinutes(nextStartTime);
    const endMinutes = toMinutes(nextEndTime);

    if (Number.isNaN(startMinutes) || Number.isNaN(endMinutes)) {
      const error = new Error("Invalid time format. Use HH:mm or HH:mm:ss");
      error.statusCode = 400;
      throw error;
    }

    if (startMinutes >= endMinutes) {
      const error = new Error("startTime must be less than endTime");
      error.statusCode = 400;
      throw error;
    }

    const doctor = await Doctor.findByPk(nextDoctorId);

    if (!doctor) {
      const error = new Error("Doctor not found");
      error.statusCode = 400;
      throw error;
    }

    const specialization = await Specialization.findByPk(nextCategory);

    if (!specialization) {
      const error = new Error("Invalid surgeryCategory");
      error.statusCode = 400;
      throw error;
    }

    const doctorSpecialization = await DoctorSpecialization.findOne({
      where: {
        doctorId: nextDoctorId,
        specializationCode: nextCategory
      }
    });

    if (!doctorSpecialization) {
      const error = new Error(
        "Selected doctor is not assigned to the chosen surgery category"
      );
      error.statusCode = 400;
      throw error;
    }

    surgery.doctorId = nextDoctorId;
    surgery.surgeryDate = nextSurgeryDate;
    surgery.startTime = nextStartTime;
    surgery.endTime = nextEndTime;
    surgery.surgeryCategory = nextCategory;
    await surgery.save();

    res.status(200).json({
      success: true,
      message: "Surgery updated successfully",
      data: surgery
    });
  } catch (error) {
    next(error);
  }
};

const deleteSurgery = async (req, res, next) => {
  try {
    const { id } = req.params;

    const surgery = await Surgery.findByPk(id);

    if (!surgery) {
      const error = new Error("Surgery not found");
      error.statusCode = 404;
      throw error;
    }

    await surgery.destroy();

    res.status(200).json({
      success: true,
      message: "Surgery deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createSurgery,
  getTodaysSurgeries,
  updateSurgeryTiming,
  deleteSurgery
};
