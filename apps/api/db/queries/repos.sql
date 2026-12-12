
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


-- name: ListRepos :many
SELECT r.*, ur.user_id
FROM repos r
LEFT JOIN user_repos ur
    ON ur.repo_id = r.id
    AND ur.user_id = sqlc.narg(user_id)::uuid
WHERE (
    sqlc.narg(cursor_created_at)::timestamptz IS NULL
    OR (r.created_at, r.id) < (
        sqlc.narg(cursor_created_at)::timestamptz,
        sqlc.narg(cursor_id)::uuid
    )
)
ORDER BY r.created_at DESC, r.id DESC
LIMIT sqlc.arg(page_limit);
