

-- name: CreateUser :one
INSERT INTO users (name, email)
VALUES ($1, $2)
RETURNING *;

-- name: UpdateUser :one
UPDATE users
SET
    name = COALESCE(sqlc.narg('name'), name),
    email = COALESCE(sqlc.narg('email'), email),

    skills = ARRAY(
        SELECT DISTINCT unnest(
            skills || COALESCE(sqlc.narg('skills')::TEXT[], '{}')
        )
    ),

    preferred_domains = ARRAY(
        SELECT DISTINCT unnest(
            preferred_domains ||
            COALESCE(sqlc.narg('preferred_domains')::TEXT[], '{}')
        )
    ),

    updated_at = NOW()
WHERE id = sqlc.arg('id')
RETURNING *;


-- name: UpdateLastClassifiedAt :exec
UPDATE users
SET last_classified_at=$1
WHERE id=$2;


-- name: GetUser :one
SELECT id, name, email FROM users
WHERE email=$1;
