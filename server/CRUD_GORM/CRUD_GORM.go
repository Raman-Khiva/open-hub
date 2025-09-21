package CRUD_GORM

//import (
//	"gorm.io/gorm"
//	"gorm.io/gorm/clause"
//)
//
//// User model
//type User struct {
//	gorm.Model
//	Name  string
//	Email string `gorm:"unique"`
//	Age   int
//}
//
//// -------------------- CRUD EXAMPLES --------------------
//
//// 1. CREATE
//
//func CreateExamples(db *gorm.DB) {
//	// Single Record
//	db.Create(&User{Name: "Alice", Email: "alice@example.com", Age: 25})
//
//	// Multiple Records
//	db.Create(&[]User{
//		{Name: "Bob", Email: "bob@example.com", Age: 30},
//		{Name: "Charlie", Email: "charlie@example.com", Age: 28},
//	})
//}
//
//// 2. READ
//
//func ReadExamples(db *gorm.DB) {
//	var user User
//	var users []User
//	var count int64
//
//	// Get first by ID
//	db.First(&user, 1)
//
//	// Get first by condition
//	db.First(&user, "email = ?", "alice@example.com")
//
//	// Get all
//	db.Find(&users)
//
//	// Get all with condition
//	db.Where("age > ?", 25).Find(&users)
//
//	// Select specific columns
//	db.Select("name", "email").Find(&users)
//
//	// Order & Limit
//	db.Order("age desc").Limit(5).Find(&users)
//
//	// Count
//	db.Model(&User{}).Where("age > ?", 20).Count(&count)
//}
//
//// 3. UPDATE
//
//func UpdateExamples(db *gorm.DB) {
//	var user User
//
//	// Single field
//	db.Model(&user).Update("Age", 26)
//
//	// Multiple fields
//	db.Model(&user).Updates(User{Age: 27, Name: "Alice Cooper"})
//
//	// Using map
//	db.Model(&user).Updates(map[string]interface{}{"Age": 28, "Name": "Alice C."})
//
//	// Update by condition
//	db.Model(&User{}).Where("name = ?", "Bob").Update("Age", 31)
//
//	// Update multiple records
//	db.Model(&User{}).Where("age < ?", 30).Update("Age", 30)
//}
//
//// 4. DELETE
//func DeleteExamples(db *gorm.DB) {
//	var user User
//
//	// Delete single record
//	db.Delete(&user)
//
//	// Delete by condition
//	db.Where("age > ?", 40).Delete(&User{})
//
//	// Permanent delete (bypass soft delete)
//	db.Unscoped().Delete(&user)
//}
//
//
//
//// 5. ADVANCED
//
//func AdvancedExamples(db *gorm.DB) {
//	var user User
//	var users []User
//
//	// FirstOrCreate
//	db.FirstOrCreate(&user, User{Email: "new@example.com"})
//
//	// FirstOrInit
//	db.FirstOrInit(&user, User{Email: "new@example.com"})
//
//	// Upsert (On Conflict)
//	db.Clauses(clause.OnConflict{
//		Columns:   []clause.Column{{Name: "email"}},
//		DoUpdates: clause.AssignmentColumns([]string{"name", "age"}),
//	}).Create(&user)
//
//	// Transaction
//	db.Transaction(func(tx *gorm.DB) error {
//		tx.Create(&user)
//		tx.Model(&User{}).Where("id = ?", user.ID).Update("Age", 30)
//		return nil
//	})
//
//	// Raw SQL
//	db.Raw("SELECT * FROM users WHERE age > ?", 25).Scan(&users)
//}
