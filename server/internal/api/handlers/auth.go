package handlers

import (
	"net/http"
	"server/internal/services/auth"
	"strings"

	"github.com/gin-gonic/gin"
)

type AuthHandler struct {
	authService *auth.AuthService
}

func NewAuthHandler(authService *auth.AuthService) *AuthHandler {
	return &AuthHandler{authService: authService}
}

func (h *AuthHandler) Register(ctx *gin.Context) {

	authHeader := ctx.GetHeader("Authorization")

	var userName string
	if err := ctx.ShouldBindJSON(userName); err != nil {
		ctx.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
	}

	if authHeader == "" {
		ctx.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{
			"error": "Authorization header not provided",
		})
		return
	}

	tokenStr := strings.TrimPrefix(authHeader, "Bearer ")

	user, token, err := h.authService.Register(ctx.Request.Context(), tokenStr, userName)

	if err != nil {
		ctx.JSON(http.StatusUnauthorized, gin.H{
			"error": err.Error(),
		})
	}

	ctx.JSON(http.StatusOK, gin.H{
		"user":  user,
		"token": token,
	})

}
