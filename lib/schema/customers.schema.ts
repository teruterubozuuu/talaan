import z from "zod";

export const CustomersSchema = z.object({
    fullName: z.string().min(2, "Name must be at least 1 character"),
    balance: z.number().default(0),
    mobileNumber: z.e164("Enter the number as +639XXXXXXXXX").or(z.literal("")),
    notes: z.string(),
})

export type Customers = z.infer <typeof CustomersSchema>;