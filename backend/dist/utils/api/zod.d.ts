import z from "zod";
declare const merchantSignup: z.ZodObject<{
    publicKey: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    publicKey: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}, {
    publicKey: string;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}>;
export { merchantSignup };
//# sourceMappingURL=zod.d.ts.map