CREATE TABLE loans (id INTEGER PRIMARY KEY, book TEXT, borrower TEXT, borrowed_on TEXT, returned_on TEXT);
INSERT INTO loans (book, borrower, borrowed_on, returned_on) VALUES
  ('Night Train', 'Ava', '2024-03-01', NULL),
  ('Garden Basics', 'Ben', '2024-03-02', '2024-03-10'),
  ('Quiet Hills', 'Ines', '2024-03-05', NULL),
  ('Paper Boats', 'Omar', '2024-03-06', '2024-03-08'),
  ('Deep Water', 'Kofi', '2024-03-09', NULL),
  ('Small Kitchens', 'Dan', '2024-03-11', '2024-03-20');
