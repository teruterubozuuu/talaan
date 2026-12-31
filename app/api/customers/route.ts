import { ApiResponseHelper } from "@/lib/api-response-helper";
import {
  CustomerRowSchema,
  CustomersSchema,
} from "@/lib/schema/customers.schema";
import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return ApiResponseHelper.unauthorized("Unauthorized");
    }

    const formData = await req.formData();
    const parsed = CustomersSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
      return ApiResponseHelper.badRequest(parsed.error.issues[0].message);
    }

    const { name, mobile_number, notes } = parsed.data;
    const trimmedName = name.trim();

    const { data, error } = await supabase
      .from("customers")
      .insert({
        owner_id: user.id,
        name: trimmedName,
        mobile_number,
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

export async function PATCH(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return ApiResponseHelper.unauthorized("Unauthorized");
    }

    const formData = await req.formData();
    const parsed = CustomerRowSchema.safeParse(Object.fromEntries(formData));

    if (!parsed.success) {
      return ApiResponseHelper.badRequest(parsed.error.issues[0].message);
    }

    const { id, name, mobile_number, notes } = parsed.data;
    const trimmedName = name.trim();

    const { data, error } = await supabase
      .from("customers")
      .update({
        name: trimmedName,
        mobile_number,
        notes,
      })
      .eq("id", id)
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

export async function DELETE(req: NextRequest) {
  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {
      data: { user },
    } = await supabase.auth.getUser();
    if (!user) {
      return ApiResponseHelper.unauthorized("Unauthorized");
    }

    const { customerId } = await req.json();

    const { error } = await supabase
    .from("customers")
    .delete()
    .eq("id", customerId);

    if (error){
        console.error("Suapabase delete error: ", error);
        return ApiResponseHelper.error("Something went wrong");
    }

    return ApiResponseHelper.success("Successfully deleted customer record");
  } catch (error) {
    console.error("API Error (Customer Record Deletion): ", error);
    return ApiResponseHelper.error("Something went wrong");
  }
}
