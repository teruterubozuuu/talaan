CREATE TABLE payments(
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    owner_id UUID NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id),
    customer_id UUID NOT NULL REFERENCES public.customers(id),
    amount NUMERIC(10,2) NOT NULL CHECK(amount > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX payments_customer_date_idx ON purchases(customer_id, created_at);

-- SELECT Policy
CREATE POLICY "Authenticated users can view payment records"
ON payments FOR SELECT
TO authenticated
USING ((select auth.uid()) = owner_id);

-- INSERT Policy
CREATE POLICY "Authenticated users can create payment records"
ON payments FOR INSERT
TO authenticated
WITH CHECK ((select auth.uid() = owner_id));

-- UPDATE Policy
CREATE POLICY "Authenticated users can update payment records"
ON payments FOR UPDATE
TO authenticated
USING ((select auth.uid() = owner_id))
WITH CHECK ((select auth.uid() = owner_id));

-- DELETE Policy
CREATE POLICY "Authenticated users can delete payment records"
ON payments FOR DELETE
TO authenticated
USING ((select auth.uid() = owner_id));