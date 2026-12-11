-- +goose Up
ALTER TABLE users
ADD COLUMN last_classified_at TIMESTAMPTZ DEFAULT null;

-- +goose Down
ALTER TABLE users
DROP COLUMN last_classified_at;
