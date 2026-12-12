SELECT customers.name, COUNT(orders.id)
FROM customers
JOIN orders ON orders.customer_id = customers.id
GROUP BY customers.id
ORDER BY customers.name;
