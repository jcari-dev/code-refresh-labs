var e=`SELECT book, borrower
FROM loans
WHERE returned_on IS NULL
ORDER BY book;
`;export{e as default};