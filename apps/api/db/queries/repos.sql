
-- name: CreateRepo :exec
INSERT INTO repos (name, owner, organisation)
VALUES ($1, $2, $3);
