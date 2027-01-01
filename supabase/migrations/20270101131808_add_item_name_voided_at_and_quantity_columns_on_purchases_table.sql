ALTER TABLE purchases
    ADD COLUMN item_name TEXT NOT NULL,
    ADD COLUMN quantity INTEGER NOT NULL CHECK (quantity > 0),
    ADD COLUMN voided_at TIMESTAMPTZ;

    
ALTER TABLE purchases RENAME COLUMN description TO notes;