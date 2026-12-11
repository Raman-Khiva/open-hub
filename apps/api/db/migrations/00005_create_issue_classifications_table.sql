-- +goose Up
CREATE TABLE issue_classifications (
    issue_id UUID NOT NULL REFERENCES issues(id)
        ON DELETE CASCADE,

    user_id UUID NOT NULL REFERENCES users(id)
        ON DELETE CASCADE,

    relevancy SMALLINT NOT NULL
        CHECK (relevancy BETWEEN 0 AND 100),

    difficulty TEXT NOT NULL
        CHECK (difficulty IN (
            'beginner',
            'intermediate',
            'advanced',
            'unknown'
        )),

    reason TEXT NOT NULL,

    classified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    PRIMARY KEY (user_id, issue_id)
);


-- +goose Down
DROP TABLE issue_classifications;
