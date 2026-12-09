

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
