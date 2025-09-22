package auth

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"server/configs"
	"server/internal/models"
	"server/internal/repository/interfaces"
)

type AuthService struct {
	userRepo interfaces.UserRepository
}

func NewAuthService(userRepo interfaces.UserRepository) *AuthService {
	return &AuthService{

		userRepo: userRepo,
	}
}

//func (s *AuthService) Register(ctx context.Context, user *models.User) (string, error) {
//
//	if err := s.userRepo.Create(ctx, user); err != nil {
//		return "", fmt.Errorf("failed to create user :%w ", err)
//	}
//	token, err := generateToken(user.Email)
//	if err != nil {
//		return "", err
//	}
//	return token, nil
//}

func (s *AuthService) Register(ctx context.Context, tokenStr string) (*models.User, string, error) {

	client, err := configs.FirebaseApp.Auth(context.Background())
	if err != nil {
		return nil, "", err
	}

	token, err := client.VerifyIDToken(context.Background(), tokenStr)
	if err != nil {
		return nil, "", err
	}

	//Fetch user info from Firebase
	userRecord, err := client.GetUser(ctx, token.UID)
	if err != nil {
		return nil, "", err
	}

	user := &models.User{
		ID:         userRecord.UID,
		Name:       userRecord.DisplayName,
		Email:      userRecord.Email,
		ImageURL:   userRecord.PhotoURL,
		ProviderID: userRecord.ProviderID, // first provider used
	}
	if err := s.userRepo.Create(ctx, user); err != nil {
		return nil, "", fmt.Errorf("failed to create user :%w ", err)
	}

	return user, tokenStr, nil
}

//
//
//func generateToken(email string) (string, error) {
//
//	claims := jwt.MapClaims{
//		"email": email,
//		"exp":   time.Now().Add(time.Hour * 24 * 30).Unix(),
//	}
//	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
//	signedToken, err := token.SignedString([]byte("topsecret"))
//	if err != nil {
//		return "", err
//	}
//	return signedToken, nil
//
//}

func (s *AuthService) GoogleLogin(ctx context.Context, code string) (*models.User, error) {
	// 1. Exchange code for token
	token, err := configs.GoogleOAuthConfigNew.Exchange(ctx, code)
	if err != nil {
		return nil, fmt.Errorf("failed to exchange code for token: %w", err)
	}

	// 2. Use token to make authenticated request
	client := configs.GoogleOAuthConfigNew.Client(ctx, token)
	resp, err := client.Get("https://www.googleapis.com/oauth2/v2/userinfo")
	if err != nil {
		return nil, fmt.Errorf("failed to fetch user info: %w", err)
	}
	defer resp.Body.Close()

	// 3. Read response
	body, err := io.ReadAll(resp.Body)
	if err != nil {
		return nil, fmt.Errorf("failed to read user info: %w", err)
	}

	// 4. Parse into temporary struct (Google’s response)
	var gUser struct {
		ID    string `json:"id"`
		Email string `json:"email"`
		Name  string `json:"name"`
	}
	if err := json.Unmarshal(body, &gUser); err != nil {
		return nil, fmt.Errorf("failed to unmarshal user info: %w", err)
	}

	// 5. Map into your app’s User model
	user := &models.User{
		ID:    gUser.ID,
		Email: gUser.Email,
		Name:  gUser.Name,
	}

	return user, nil
}
