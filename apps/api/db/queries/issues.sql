

-- name: CreateManyIssues :copyfrom
INSERT INTO issues(
    github_id,
    number,

    title,
    url,
    state  ,
    author ,
    body   ,

    closed_at,
    created_at,
    updated_at,

    repo_id)
VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11);


-- name: UpsertIssues :batchexec
INSERT INTO issues(
    github_id,
    number,

    title,
    url,
    state  ,
    author ,
    body   ,

    closed_at,
    created_at,
    updated_at,

    repo_id)

VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
ON CONFLICT (github_id)
DO UPDATE SET
    title = EXCLUDED.title,
    number = EXCLUDED.number,
    url = EXCLUDED.url,
    state = EXCLUDED.state,
    author = EXCLUDED.author,
    body   = EXCLUDED.body,

    closed_at = EXCLUDED.closed_at,
    updated_at = EXCLUDED.updated_at;
