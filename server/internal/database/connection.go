package database

import (
	"fmt"
	"log"
	"server/configs"

	"gorm.io/driver/postgres"
	"gorm.io/gorm"
)

var DB *gorm.DB

func ConnectDB() *gorm.DB {

	cnf := configs.GetConfig()

	dsn := cnf.Database.DSN
	fmt.Println("dsn:", dsn)
	db, err := gorm.Open(postgres.Open(dsn), &gorm.Config{})

	if err != nil {
		log.Fatal(err)
	}

	fmt.Println("Connected to database", db)

	DB = db

	return DB

}

func GetDB() *gorm.DB {
	return DB
}
