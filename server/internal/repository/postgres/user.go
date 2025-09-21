package postgres

import (
	"context"
	"server/internal/models"
	"server/internal/repository/interfaces"

	"gorm.io/gorm"
)

type UserRepo struct {
	db *gorm.DB
}

func NewUserRepo(db *gorm.DB) interfaces.UserRepository {
	return &UserRepo{
		db: db,
	}
}

//type UserRepository interface{
//	User CRUD operations
//	Create(ctx context.Context, user *models.User) error
//	GetByID(ctx context.Context, id uuid.UUID) (*models.User, error)
//	GetByUsername(ctx context.Context, username string) (*models.User, error)
//	Update(ctx context.Context, user *models.User) error
//}

func (r *UserRepo) Create(ctx context.Context, user *models.User) error {

	if err := r.db.WithContext(ctx).Create(user).Error; err != nil {
		return err
	}
	return nil
}

// GetByEmail GetByEmail(ctx context.Context, email string) (*models.User, error)
//func (r *UserRepo) GetByEmail(ctx context.Context, email string) (*models.User, error) {
//	var user models.User
//
//	if err := r.db.WithContext(ctx).First(&user, "email = ?", email).Error; err != nil {
//		return nil, err
//	}
//	return &user, nil
//}

// Delete Delete(ctx context.Context, id uuid.UUID) error
//func (r *UserRepo) Delete(ctx context.Context, id uuid.UUID) error {
//	if err := r.db.WithContext(ctx).Delete(&models.User{}, id).Error; err != nil {
//		return err
//	}
//	return nil
//}
