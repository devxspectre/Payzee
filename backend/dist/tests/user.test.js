//Test user can signup
import axios from "axios";
import { BACKEND_URL } from "../config.js";
describe("Authentication tests", () => {
    test("User should not be able to signup with fake public keys", async () => {
        const response = await axios.post(`${BACKEND_URL}/user/signup`, {
            publicKey: "3Exg1bwcYyQP926DF321hoojVqMZNAkNZgfh",
            firstName: "test",
            lastName: "user",
            email: "test@user.com",
            password: "123456",
        });
        expect(response.status).not.toBe(200);
    });
    test("User is able to signup with correct input formats", async () => {
        const response = await axios.post(`${BACKEND_URL}/user/signup`, {
            publicKey: "3Exg1bwcYyQP926DF321hoojVqMZNAkNZgfhsNmEyzfC",
            firstName: "test",
            lastName: "user",
            email: "test@user.com",
            password: "123456",
        });
        expect(response.status).toBe(200);
    });
    test("User should not signup more than once from the same wallet", async () => {
        const response = await axios.post(`${BACKEND_URL}/user/signup`, {
            publicKey: "3Exg1bwcYyQP926DF321hoojVqMZNAkNZgfhsNmEyzfC",
            firstName: "test",
            lastName: "user",
            email: "test@user.com",
            password: "123456",
        });
        expect(response.status).not.toBe(200);
    });
});
//# sourceMappingURL=user.test.js.map