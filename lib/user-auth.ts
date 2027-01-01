import { createClient } from "@/utils/supabase/server";
import { cookies } from "next/headers";

export async function getAuthUser() {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const { data: { user }, error } = await supabase.auth.getUser();

    if (error) {
        const isAuthProblem =
            error.status !== undefined && error.status >= 400 && error.status < 500;

        if (!isAuthProblem) {
            throw error; // unexpected: let the route's catch log it
        }
        // otherwise: not logged in or a bad token, so user is null
    }

    return { supabase, user };
}