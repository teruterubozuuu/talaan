import { ApiResponseHelper } from "@/lib/api-response-helper";
import { CustomersSchema } from "@/lib/schema/customers.schema";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
    try {
        const cookieStore = await cookies();
        const supabase = createClient(cookieStore);

        const { data: { user } } = await supabase.auth.getUser();
        if (!user) {
            return ApiResponseHelper.unauthorized("Unauthorized");
        }

        const formData = await req.formData();
        const parsed = CustomersSchema.safeParse(Object.fromEntries(formData));

        if (!parsed.success) {
            return ApiResponseHelper.badRequest(parsed.error.issues[0].message);
        }

        const { fullName, mobileNumber, notes } = parsed.data;

        const { data, error } = await supabase
            .from("customers")
            .insert({
                owner_id: user.id,
                name: fullName,
                mobile_number: mobileNumber,
                notes,
            })
            .select()
            .single();

        if (error) {
            console.error("Supabase insert error:", error);
            return ApiResponseHelper.error("Something went wrong");
        }

        return ApiResponseHelper.created(data, "Successfully added a customer");
    } catch (error) {
        console.error("API Error (Form submission):", error);
        return ApiResponseHelper.error("Something went wrong");
    }
}