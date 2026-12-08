package database

import (
	"context"

	"github.com/jackc/pgx/v5/pgxpool"
)

func ConnectDB(ctx context.Context, connection_string string) (*pgxpool.Pool, error) {

	pool, err := pgxpool.New(ctx, connection_string)

	if err != nil {
		return nil, err
	}

	return pool, nil
}
