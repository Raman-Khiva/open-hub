//package server
//
//import (
//	"errors"
//	"io/ioutil"
//	"net/http"
//	"server/internal/models"
//
//	"github.com/gin-gonic/gin"
//)
//
//func (s *AuthService) GoogleLogin(ctx context.Context, code string) (*models.User, error) {
//	token, err := config.GoogleOAuthConfig.Exchange(ctx, code)
//	if err != nil {
//		return nil, err
//	}
//
//	// Get user info from Google API
//	client := config.GoogleOAuthConfig.Client(ctx, token)
//	resp, err := client.Get("https://www.googleapis.com/oauth2/v2/userinfo")
//	if err != nil {
//		return nil, err
//	}
//	defer resp.Body.Close()
//
//	body, _ := ioutil.ReadAll(resp.Body)
//	var googleUser struct {
//		ID    string `json:"id"`
//		Email string `json:"email"`
//		Name  string `json:"name"`
//	}
//	if err := json.Unmarshal(body, &googleUser); err != nil {
//		return nil, err
//	}
//
//	// Check if user exists in DB
//	user, err := s.UserRepo.GetByEmail(ctx, googleUser.Email)
//	if err != nil && !errors.Is(err, repositories.ErrUserNotFound) {
//		return nil, err
//	}
//
//	if user == nil {
//		// Create new user
//		user = &models.User{
//			Name:  googleUser.Name,
//			Email: googleUser.Email,
//		}
//		if err := s.UserRepo.Create(ctx, user); err != nil {
//			return nil, err
//		}
//	}
//
//	return user, nil
//}
//
//func (h *AuthHandler) GoogleCallback(ctx *gin.Context) {
//	code := ctx.Query("code")
//	if code == "" {
//		ctx.JSON(http.StatusBadRequest, gin.H{"error": "Code not found"})
//		return
//	}
//
//	user, err := h.AuthService.GoogleLogin(ctx, code)
//	if err != nil {
//		ctx.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
//		return
//	}
//
//	ctx.JSON(http.StatusOK, gin.H{
//		"message": "Login successful",
//		"user":    user,
//	})
//}
