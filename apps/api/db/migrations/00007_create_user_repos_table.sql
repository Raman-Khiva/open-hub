-- +goose Up
CREATE TABLE user_repos (
    user_id UUID NOT NULL REFERENCES users(id),
    repo_id UUID NOT NULL REFERENCES repos(id),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- +goose Down
DROP TABLE user_repos;
