import z from "zod";
const merchantSignup = z.object({
    publicKey: z.string().trim(),
    firstName: z.string().trim(),
    lastName: z.string().trim(),
    email: z.string().trim(),
    password: z.string().min(6),
});
export { merchantSignup };
//# sourceMappingURL=zod.js.map