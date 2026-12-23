import DashboardPage from "@/components/pages/dashboard/DashboardPage";
import { Button } from "@/components/ui/button";
import { createClient } from "@supabase/supabase-js";
import Image from "next/image";
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/dashboard");
}
