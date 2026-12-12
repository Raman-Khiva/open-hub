.PHONY: migrate-up migrate-down migrate-create generate-sqlc go-air start generate-oapi-code generate-oapi-code watch-oapi

start:
	make -j2 watch-oapi watch-api

watch-api:
	go tool air

watch-oapi:
	watchexec -w openapi.yaml -w oapi-codegen.yaml -- make generate-oapi-code

migrate-up:
	goose -dir db/migrations postgres ${OPENHUB_DATABASE_URL} up

migrate-down:
	goose -dir db/migrations postgres ${OPENHUB_DATABASE_URL} down

migrate-create:
	goose -dir db/migrations create -s "$(wordlist 2, $(words $(MAKECMDGOALS)), $(MAKECMDGOALS))" sql

generate-sqlc:
	sqlc generate

generate-oapi-code:
	go tool oapi-codegen -config oapi-codegen.yaml openapi.yaml

go-air:
	go tool air
