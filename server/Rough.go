package handlers

import (
	"context"
	"net/http"
	"server/configs"
	"server/internal/models"
	"server/internal/repository/interfaces"
	"strings"

	firebaseAuth "firebase.google.com/go/auth"
	"github.com/gin-gonic/gin"
)

type AuthHandler struct {
	UserRepo interfaces.UserRepository
}

func NewAuthHandler(userRepo interfaces.UserRepository) *AuthHandler {
	return &AuthHandler{UserRepo: userRepo}
}

func (h *AuthHandler) Register(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	if authHeader == "" {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Authorization header required"})
		return
	}

	tokenStr := strings.TrimPrefix(authHeader, "Bearer ")
	client, err := configs.FirebaseApp.Auth(context.Background())
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Firebase client error"})
		return
	}

	// Verify Firebase ID token
	token, err := client.VerifyIDToken(context.Background(), tokenStr)
	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Invalid token"})
		return
	}

	// Fetch user info from Firebase
	userRecord, err := client.GetUser(context.Background(), token.UID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to get user info"})
		return
	}

	// Map Firebase info to your User model
	user := &models.User{
		FirebaseUID: userRecord.UID,
		Name:        userRecord.DisplayName,
		Email:       userRecord.Email,
		ImageURL:    userRecord.PhotoURL,
		ProviderID:  userRecord.ProviderID, // first provider used
	}

	// Save in your database
	if err := h.UserRepo.Create(c.Request.Context(), user); err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to save user"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "User registered successfully",
		"user":    user,
	})
}
