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
		//auth.POST("/register", authHandler.Register)
		auth.GET("/google/register", authHandler.GoogleRegister)
		//auth.GET("/google/register", func(ctx *gin.Context) {
		//	ctx.JSON(200, gin.H{
		//		"message": "api/auth/google/register is fine",
		//	})
		//})
		auth.GET("/google/callback", authHandler.GoogleCallback)
		//auth.GET("/google/callback", func(ctx *gin.Context) {
		//	ctx.JSON(200, gin.H{
		//		"message": "/google/callback is working fine",
		//	})
		//})
	}
}
