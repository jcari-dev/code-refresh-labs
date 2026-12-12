SELECT book, borrower
FROM loans
WHERE returned_on IS NULL
ORDER BY book;
