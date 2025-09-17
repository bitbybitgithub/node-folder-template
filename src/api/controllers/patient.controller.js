//contains controller logic
const { logger } = require("../../config");
const httpStatus = require("../../core/constants/httpStatus");
const { getPatientsService } = require("../services/patient.service");

const getPatientsController = async (req, res, next) => {
  try {
    logger.info(`${req.method} ${req.originalUrl} - ${req.ip}`);
    const users = await getPatientsService();
    res.status(httpStatus.OK).json(users);
  } catch (error) {
    next(error);
  }
};

module.exports = { getPatientsController };
