CREATE VIEW customer_balances
WITH (security_invoker = true) AS
SELECT
    c.id AS customer_id,
    c.owner_id,
    c.name,
    COALESCE(pu.total,0) - COALESCE(pa.total, 0) AS balance
FROM customers c
LEFT JOIN(
    SELECT customer_id, sum(amount) AS total
    FROM purchases
    GROUP BY customer_id
) pu on pu.customer_id = c.id 
LEFT JOIN(
    SELECT customer_id, sum(amount) AS total
    FROM payments
    GROUP BY customer_id
) pa on pa.customer_id = c.id;

