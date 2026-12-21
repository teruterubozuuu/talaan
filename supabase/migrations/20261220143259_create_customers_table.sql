CREATE TABLE customers(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id),
    name TEXT NOT NULL,
    mobile_number TEXT,
    notes TEXT,
    created_at timestamptz NOT NULL DEFAULT NOW()
);

ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;

-- SELECT Policy
CREATE POLICY "Authenticated users can view customer records"
ON customers FOR SELECT
TO authenticated
USING ((select auth.uid()) = owner_id);

-- INSERT Policy
CREATE POLICY "Authenticated users can create customer records"
ON customers FOR INSERT
TO authenticated
WITH CHECK ((select auth.uid() = owner_id));

-- UPDATE Policy
CREATE POLICY "Authenticated users can update customer records"
ON customers FOR UPDATE
TO authenticated
USING ((select auth.uid() = owner_id))
WITH CHECK ((select auth.uid() = owner_id));

-- DELETE Policy
CREATE POLICY "Authenticated users can delete customer records"
ON customers FOR DELETE
TO authenticated
USING ((select auth.uid() = owner_id));