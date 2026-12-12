CREATE TABLE customers (id INTEGER PRIMARY KEY, name TEXT, city TEXT);
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer_id INTEGER, item TEXT, total REAL);
INSERT INTO customers (id, name, city) VALUES
  (1, 'Lena', 'Lisbon'), (2, 'Raj', 'Leeds'), (3, 'Sofia', 'Porto'), (4, 'Tariq', 'Leeds'), (5, 'Marco', 'Turin');
INSERT INTO orders (id, customer_id, item, total) VALUES
  (1, 1, 'desk lamp', 32), (2, 2, 'mug', 9), (3, 1, 'notebook', 4.5), (4, 3, 'backpack', 45), (5, 2, 'pen set', 12);
