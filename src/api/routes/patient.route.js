const express = require("express");
const { getPatientsController } = require("../controllers/patient.controller");
const validatePatient = require("../validators/patient.validator");
const httpStatus = require("../../core/constants/httpStatus");
const router = express.Router();

/**
 * @swagger
 * tags:
 *   name: Patients
 *   description: Patients management APIs
 */

/**
 * @swagger
 * /patients:
 *   get:
 *     summary: Get all Patients
 *     tags: [Patients]
 *     responses:
 *       200:
 *         description: List of all Patients
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: string
 *                     example: "1"
 *                   name:
 *                     type: string
 *                     example: "John Doe"
 */
router.get("/patients", getPatientsController);

/**
 * @swagger
 * /patients:
 *   post:
 *     summary: Create a new patient
 *     tags: [Patients]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               first_name:
 *                 type: string
 *                 example: Pratham
 *               last_name:
 *                 type: string
 *                 example: Ahire
 *               date_of_birth:
 *                 type: string
 *                 format: date-time
 *                 example: 2025-08-31T18:30:00.000Z
 *               gender:
 *                 type: string
 *                 enum: [Male, Female, Other]
 *                 example: Male
 *               email:
 *                 type: string
 *                 example: pratham34@gmail.com
 *               password:
 *                 type: string
 *                 example: pratham@12
 *               mobile_number:
 *                 type: string
 *                 example: 9494843841
 *               address:
 *                 type: string
 *                 example: 123 Raj Mahal Road
 *               pincode:
 *                 type: string
 *                 example: 400095
 *               state:
 *                 type: string
 *                 example: Maharashtra
 *               city:
 *                 type: string
 *                 example: Mumbai
 *               additional_ques_1:
 *                 type: string
 *               additional_ques_2:
 *                 type: string
 *               additional_ques_3:
 *                 type: string
 *               additional_ques_4:
 *                 type: string
 *               additional_ques_5:
 *                 type: string
 *     responses:
 *       200:
 *         description: Patient created successfully
 */
router.post("/patients", validatePatient, (req, res) => {
  console.log(req.body);

  res
    .status(httpStatus.CREATED)
    .json({ message: "Patient created successfully", id: 1 });
});

module.exports = router;
