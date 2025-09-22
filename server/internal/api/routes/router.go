package routes

import (
	"server/internal/api/handlers"

	"github.com/gin-gonic/gin"
)

func SetupAuthRoutes(router *gin.RouterGroup, authHandler *handlers.AuthHandler) {

	auth := router.Group("/auth")
	{
		auth.GET("/health", func(c *gin.Context) {
			c.JSON(200, gin.H{
				"auth health": "1",
			})
		})
		auth.POST("/register", authHandler.Register)

	}
}
