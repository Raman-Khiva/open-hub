package main

import (
	"fmt"
	"log"
	"net/http"
	"server/configs"

	"github.com/gin-gonic/gin"
)

func main() {

	cfg, err := configs.LoadConfig("configs/config.yaml")

	if err != nil {
		log.Fatal(err)
	}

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

	router.Run(fmt.Sprintf(":%d", cfg.Server.Port))
}
