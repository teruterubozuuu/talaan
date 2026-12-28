import z from "zod";

// For Adding Customers
export const CustomersSchema = z.object({
    name: z.string().min(2, "Name must be at least 1 character"),
    balance: z.number().default(0),
    mobile_number: z.e164("Enter the number as +639XXXXXXXXX").or(z.literal("")),
    notes: z.string()
})

// For fetching customers from database + id and balance
export const CustomerRowSchema = CustomersSchema.extend({
    id: z.string(),
    balance: z.number(),
});

export type CustomerRow = z.infer<typeof CustomerRowSchema>;
export type Customers = z.infer <typeof CustomersSchema>;


