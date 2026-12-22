import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";
import { createClient } from "./utils/supabase/server";

export async function proxy(req: NextRequest){
    const res = NextResponse.next({request: req});

    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);

    const {data} = await supabase.auth.getClaims();
    const isLoggedIn = !!data?.claims;
    const isLoginPage = req.nextUrl.pathname.startsWith('/login');

    if (isLoggedIn === isLoginPage){
        const url = new URL(isLoggedIn ? "/dashboard" : "/login", req.url);
        const redirect = NextResponse.redirect(url);
        res.cookies.getAll().forEach((c)=> redirect.cookies.set(c));
        return redirect;
    }

    return res;
}

export const config = {
    matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|webp)$).*)"],
};