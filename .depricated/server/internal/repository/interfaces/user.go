package interfaces

import (
	"context"
	"errors"
	"server/internal/models"

	"github.com/google/uuid"
)

var (
	ErrUserNotFound    = errors.New("user not found")
	ErrUserExists      = errors.New("user already exists")
	ErrEmailExists     = errors.New("email already exists")
	ErrUsernameExists  = errors.New("username already exists")
	ErrInvalidProvider = errors.New("invalid OAuth provider")
)

type UserRepository interface {
	// Create User CRUD operations
	Create(ctx context.Context, user *models.User) error
	// GetByEmail Create(user *models.TUser) error
	//GetByID(ctx context.Context, id uuid.UUID) (*models.User, error)
	//GetByEmail(ctx context.Context, email string) (*models.User, error)
	//GetByUsername(ctx context.Context, username string) (*models.User, error)
	//Update(ctx context.Context, user *models.User) error
	//Delete(ctx context.Context, id uuid.UUID) error

	// OAuth operations
	//GetByOAuthProvider(ctx context.Context, provider, providerID string) (*models.User, error)
	//CreateOAuthProvider(ctx context.Context, provider *models.OAuthProvider) error
	//UpdateOAuthProvider(ctx context.Context, provider *models.OAuthProvider) error
	//DeleteOAuthProvider(ctx context.Context, userID uuid.UUID, provider string) error

	// Validation operations
	//EmailExists(ctx context.Context, email string) (bool, error)
	//UsernameExists(ctx context.Context, username string) (bool, error)

	// Auth-related operations
	//UpdatePassword(ctx context.Context, userID uuid.UUID, passwordHash string) error
	//UpdateEmailVerification(ctx context.Context, userID uuid.UUID, verified bool) error
	//UpdateLastLogin(ctx context.Context, userID uuid.UUID) error
}

type SessionRepository interface {
	CreateSession(ctx context.Context, session *models.Session) error
	GetSession(ctx context.Context, token string) (*models.Session, error)
	UpdateSession(ctx context.Context, session *models.Session) error
	DeleteSession(ctx context.Context, token string) error
	DeleteUserSessions(ctx context.Context, userID uuid.UUID) error
	GetUserSessions(ctx context.Context, userID uuid.UUID) ([]models.Session, error)
	CleanExpiredSessions(ctx context.Context) error
}

//type RefreshTokenRepository interface {
//	CreateRefreshToken(ctx context.Context, token *models.RefreshToken) error
//	GetRefreshToken(ctx context.Context, token string) (*models.RefreshToken, error)
//	RevokeRefreshToken(ctx context.Context, token string) error
//	RevokeUserRefreshTokens(ctx context.Context, userID uuid.UUID) error
//	CleanExpiredTokens(ctx context.Context) error
//}
