package models

import (
	"time"

	"github.com/google/uuid"
)

type User struct {
	ID    string `gorm:"not null" json:"id"` // Firebase UID
	Email string `gorm:"unique;not null" json:"email"`
	//Username   string `gorm:"unique;not null" json:"username"` // Custom username
	Name       string `json:"name,omitempty"`
	ImageURL   string `json:"picture,omitempty"`
	ProviderID string `json:"provider,omitempty"`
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

// TableName overrides
func (User) TableName() string {
	return "users"
}

func (Session) TableName() string {
	return "sessions"
}
