import * as z from "zod"; 

export const LoginSchema = z.object({
    email: z.email(),
    password: z.string().min(6, "Password is too short")
});

export type LoginInput = z.infer<typeof LoginSchema>;