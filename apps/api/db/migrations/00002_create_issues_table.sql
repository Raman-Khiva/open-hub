-- +goose Up
CREATE TABLE issues(
    id  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    github_id TEXT UNIQUE NOT NULL,
    number INTEGER NOT NULL,

    title TEXT NOT NULL,
    url     TEXT NOT NULL,
    state   TEXT NOT NULL CHECK (state IN ('OPEN', 'CLOSED')),
    author  TEXT,
    body    TEXT,

    closed_at  TIMESTAMPZ,
    created_at TIMESTAMPZ NOT NULL,
    updated_at TIMESTAMPZ NOT NULL,

    repo_id  UUID NOT NULL REFERENCES repos(id) on DELETE CASCADE

);

CREATE INDEX idx_issues_repo_id ON issues(repo_id);

-- +goose Down
DROP TABLE issues;
