//contains business logic
const { getPatients } = require("../repositories/patient.repository");

const getPatientsService = async () => {
  const users = await getPatients();
  return users;
};

module.exports = { getPatientsService };
