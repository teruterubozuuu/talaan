import CustomersPage from '@/components/pages/customers/CustomersPage';
import { getAuthUser } from '@/lib/user-auth'
import { redirect } from 'next/navigation'

export default async function Customers() {

    const {supabase, user} = await getAuthUser();

    if (!user) {
        redirect("/login");
    }

    const {data: customersData, error: customerError} = await supabase
    .from("customers")
    .select("id, balance, name, mobile_number, notes")
    .eq("owner_id", user.id);

    if (customerError) {
        console.error("Failed to load customers:", customerError);
        throw new Error("Could not load customers");
    }

    return <CustomersPage customers={customersData}/>
}
