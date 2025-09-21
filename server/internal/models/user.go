package models

import (
	"time"

	"github.com/google/uuid"
	"gorm.io/gorm"
)

type User struct {
	ID        string `gorm:"primaryKey" ` // Firebase UID
	Email     string `gorm:"uniqueIndex"`
	Name      string
	PhotoURL  string
	Providers []AuthProvider `gorm:"foreignKey:UserID"` // Linked providers
	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}

type AuthProvider struct {
	ID          uint   `gorm:"primaryKey;autoIncrement"`
	UserID      string `gorm:"index"` // Firebase UID
	ProviderID  string // e.g. "google.com", "github.com", "password"
	ProviderUID string // UID given by provider (like Google sub, GitHub id)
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

func (AuthProvider) TableName() string {
	return "auth_providers"
}

func (Session) TableName() string {
	return "sessions"
}
