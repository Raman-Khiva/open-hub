-- +goose Up
CREATE TABLE issues(
    id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    url     TEXT,
    author  TEXT,

    repo_id  UUID REFERENCES repos(id)

);

-- +goose Down
DELETE TABLE issues;
