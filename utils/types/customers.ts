import { CustomerRow, Customers } from "@/lib/schema/customers.schema";
import { Dispatch, SetStateAction } from "react";

export type AddCustomersProps = {
    setCustomersList: Dispatch<SetStateAction<CustomerRow[]>>;
}