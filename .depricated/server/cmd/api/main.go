package main

import (
	"fmt"
	"log"
	"net/http"
	"server/configs"
	"server/internal/api/handlers"
	"server/internal/api/routes"
	"server/internal/database"
	"server/internal/models"
	"server/internal/repository/postgres"
	"server/internal/services/auth"

	"github.com/gin-gonic/gin"
)

func main() {

	cfg, err := configs.LoadConfig("configs/config.yaml")

	if err != nil {
		log.Fatal(err)
	}

	db := database.ConnectDB()
	configs.InitFirebase()

	if err := db.AutoMigrate(&models.User{}); err != nil {
		fmt.Println(err)
	}

	userRepo := postgres.NewUserRepo(db)
	authService := auth.NewAuthService(userRepo)
	authHandler := handlers.NewAuthHandler(authService)

	router := gin.Default()

	router.GET("/ping", func(ctx *gin.Context) {
		ctx.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})
	router.GET("/health", func(ctx *gin.Context) {
		ctx.JSON(http.StatusOK, gin.H{
			"health": "100%",
		})
	})

	//router.POST("/users/add", handlers.AddUser)
	//
	//router.GET("/users/getAll", handlers.GetAllUsers)

	api := router.Group("/api")
	{
		routes.SetupAuthRoutes(api, authHandler)
	}

	if err := router.Run(fmt.Sprintf(":%d", cfg.Server.Port)); err != nil {
		log.Fatal(err)
	}

}
