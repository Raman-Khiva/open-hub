package handlers

import (
	"net/http"
	"server/internal/database"
	"server/internal/models"

	"github.com/gin-gonic/gin"
)

func GetAllUsers(ctx *gin.Context) {

	db := database.GetDB()

	var users []models.TUser
	result := db.Find(&users)
	if result.Error != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"status": "failed",
			"error":  result.Error.Error(),
		})
		return
	}

	ctx.JSON(http.StatusOK, gin.H{
		"status": "success",
		"users":  users,
	})
}

func AddUser(ctx *gin.Context) {
	db := database.GetDB()

	var user models.TUser

	if err := ctx.ShouldBindJSON(&user); err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"status": "failed",
		})
		return
	}
	if err := db.Create(&user).Error; err != nil {
		ctx.JSON(http.StatusInternalServerError, gin.H{
			"status": "failed",
			"error":  err.Error(),
		})
		return
	}
	ctx.JSON(http.StatusOK, gin.H{
		"status":  "success",
		"message": "User added successfully",
		"user":    user,
	})
}
