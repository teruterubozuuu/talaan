"use client";

import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
    const router = useRouter();
    const signOut = async() => {
        const supabase = createClient();
        await supabase.auth.signOut();
        toast.add({
            type: "info",
            description: "You signed out from Talaan"
        })
        
        router.replace("/login");
        router.refresh();
    }
  return (
    <div>
        <Button onClick={signOut}>Sign out</Button>
    </div>
  )
}
