


-- name: InsertClassifications :copyfrom
INSERT INTO issue_classifications ( issue_id, user_id, relevancy, difficulty, reason)
VALUES ($1, $2, $3, $4, $5);
