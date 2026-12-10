
-- name: CreateRepo :exec
INSERT INTO repos (name, owner, organisation)
VALUES ($1, $2, $3);

-- name: GetRepos :many
SELECT * FROM repos;

-- name: UpdateSyncedAT :exec
UPDATE repos
SET synced_at = $1
Where id=$2;

-- name: ListReposForSync :many
SELECT id, name, owner, synced_at FROM repos;
