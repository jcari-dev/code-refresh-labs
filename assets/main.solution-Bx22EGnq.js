var e=`SELECT customers.name, orders.item
FROM orders
JOIN customers ON customers.id = orders.customer_id
ORDER BY orders.id;
`;export{e as default};