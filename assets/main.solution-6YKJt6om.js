var e=`SELECT customers.name, COUNT(orders.id)
FROM customers
LEFT JOIN orders ON orders.customer_id = customers.id
GROUP BY customers.id
ORDER BY customers.name;
`;export{e as default};