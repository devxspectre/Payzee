//Test user can signup
const axios = require("axios");
const { BACKEND_URL } = require("../config");
describe("Authentication tests", () => {
  test("User is able to signup with correct input formats", async () => {
    const response = await axios.post(`${BACKEND_URL}/user/signup`, {
      publicKey: "",
      firstName: "",
      lastName: "",
      email: "",
      password: "",
    });
    expect(response.status).toBe(200);
  });
});
