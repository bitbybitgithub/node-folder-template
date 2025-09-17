// patient.validator.js
const Joi = require("joi");

const patientSchema = Joi.object({
  first_name: Joi.string().min(2).max(50).required(),
  last_name: Joi.string().min(2).max(50).required(),
  date_of_birth: Joi.date().iso().required(),
  gender: Joi.string().valid("Male", "Female", "Other").required(),
  password: Joi.string().required(), // already hashed
  email: Joi.string().email().required(),
  mobile_number: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .required(),
  address: Joi.string().max(200).required(),
  pincode: Joi.string()
    .pattern(/^[0-9]{6}$/)
    .required(),
  state: Joi.string().required(),
  city: Joi.string().required(),
  additional_ques_1: Joi.string().allow(""),
  additional_ques_2: Joi.string().allow(""),
  additional_ques_3: Joi.string().allow(""),
  additional_ques_4: Joi.string().allow(""),
  additional_ques_5: Joi.string().allow(""),
});

function validatePatient(req, res, next) {
  const { error } = patientSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });
  next();
}

module.exports = validatePatient;
