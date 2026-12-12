SELECT book, borrower
FROM loans
WHERE returned_on = NULL
ORDER BY book;
