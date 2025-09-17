// tests/patient.test.js
const request = require("supertest");
const app = require("../app"); // your Express app

describe("Patient Insert API", () => {
  it("should create a new patient", async () => {
    const res = await request(app).post("/api/patients").send({
      first_name: "Pratham",
      last_name: "Ahire",
      date_of_birth: "2025-08-31T18:30:00.000Z",
      gender: "Male",
      email: "pratham34@gmail.com",
      password: "pratham@12",
      mobile_number: "9494843841",
      address: "123 Raj Mahal Road",
      pincode: "400095",
      state: "Maharashtra",
      city: "Mumbai",
      additional_ques_1: "string",
      additional_ques_2: "string",
      additional_ques_3: "string",
      additional_ques_4: "string",
      additional_ques_5: "string",
    });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
  });
  // it("should fetch all patients", async () => {
  //   const res = await request(app).get("/api/patients");

  //   // Status code
  //   expect(res.statusCode).toBe(200);

  //   // Response type
  //   expect(Array.isArray(res.body)).toBe(true);
  //   // Example: first item check
  //   expect(res.body[0]).toHaveProperty("id");
  //   expect(res.body[0]).toHaveProperty("name");
  // });
});
