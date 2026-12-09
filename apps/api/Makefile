.PHONY: migrate-up migrate-down migrate-create generate-sqlc go-air start

migrate-up:
	goose -dir db/migrations postgres ${OPENHUB_DATABASE_URL} up

migrate-down:
	goose -dir db/migrations postgres ${OPENHUB_DATABASE_URL} down

migrate-create:
	goose -dir db/migrations create -s "$(wordlist 2, $(words $(MAKECMDGOALS)), $(MAKECMDGOALS))" sql


generate-sqlc:
	sqlc generate

go-air:
	go tool air

start: go-air
