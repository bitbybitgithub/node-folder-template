//call database and get data
const { pool } = require("../../config/index");

const getPatients = async () => {
  const users = await pool.query(
    "SELECT * FROM patient_registration limit 10 "
  );
  return users.rows;
};

module.exports = { getPatients };
