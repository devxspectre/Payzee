import { merchantSignup } from "../utils/api/index.js";
export const signupController = async (req, res) => {
    const parsedInputs = merchantSignup.safeParse(req.body);
    if (!parsedInputs.success) {
        return res.status(400).json({
            message: "Incorrect input format",
        });
    }
};
//# sourceMappingURL=authController.js.map