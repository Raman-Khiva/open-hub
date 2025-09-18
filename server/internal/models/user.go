package models

import (
	"time"

	"github.com/google/uuid"
	"github.com/lib/pq"

	"gorm.io/gorm"
)

type User struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	Email     string    `json:"email" gorm:"uniqueIndex;not null"`
	Username  string    `json:"username" gorm:"uniqueIndex;not null"`
	FirstName string    `json:"first_name"`
	LastName  string    `json:"last_name"`
	Avatar    string    `json:"avatar"`
	Bio       string    `json:"bio"`
	Location  string    `json:"location"`
	Website   string    `json:"website"`
	Company   string    `json:"company"`

	// Authentication fields
	PasswordHash  string `json:"-" gorm:"column:password_hash"`
	EmailVerified bool   `json:"email_verified" gorm:"default:false"`
	IsActive      bool   `json:"is_active" gorm:"default:true"`

	// Profile fields
	PublicProfile bool           `json:"public_profile" gorm:"default:true"`
	Skills        pq.StringArray `json:"skills" gorm:"type:text[]"`
	Interests     pq.StringArray `json:"interests" gorm:"type:text[]"`

	// OAuth connections
	OAuthProviders []OAuthProvider `json:"oauth_providers" gorm:"foreignKey:UserID"`

	// Timestamps
	CreatedAt time.Time      `json:"created_at"`
	UpdatedAt time.Time      `json:"updated_at"`
	DeletedAt gorm.DeletedAt `json:"-" gorm:"index"`
}

type OAuthProvider struct {
	ID           uuid.UUID  `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	UserID       uuid.UUID  `json:"user_id" gorm:"type:uuid;not null"`
	Provider     string     `json:"provider" gorm:"not null"` // github, google
	ProviderID   string     `json:"provider_id" gorm:"not null"`
	Username     string     `json:"username"`
	Email        string     `json:"email"`
	Avatar       string     `json:"avatar"`
	AccessToken  string     `json:"-"`
	RefreshToken string     `json:"-"`
	ExpiresAt    *time.Time `json:"expires_at"`
	CreatedAt    time.Time  `json:"created_at"`
	UpdatedAt    time.Time  `json:"updated_at"`
}

type Session struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	UserID    uuid.UUID `json:"user_id" gorm:"type:uuid;not null"`
	Token     string    `json:"-" gorm:"uniqueIndex;not null"`
	UserAgent string    `json:"user_agent"`
	IPAddress string    `json:"ip_address"`
	ExpiresAt time.Time `json:"expires_at"`
	IsActive  bool      `json:"is_active" gorm:"default:true"`
	CreatedAt time.Time `json:"created_at"`
	UpdatedAt time.Time `json:"updated_at"`
}

type RefreshToken struct {
	ID        uuid.UUID `json:"id" gorm:"type:uuid;primary_key;default:gen_random_uuid()"`
	UserID    uuid.UUID `json:"user_id" gorm:"type:uuid;not null"`
	Token     string    `json:"-" gorm:"uniqueIndex;not null"`
	ExpiresAt time.Time `json:"expires_at"`
	IsRevoked bool      `json:"is_revoked" gorm:"default:false"`
	CreatedAt time.Time `json:"created_at"`
}

// TableName overrides
func (User) TableName() string {
	return "users"
}

func (OAuthProvider) TableName() string {
	return "oauth_providers"
}

func (Session) TableName() string {
	return "sessions"
}

func (RefreshToken) TableName() string {
	return "refresh_tokens"
}
