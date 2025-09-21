package configs

import (
	"os"
	"strconv"
	"time"

	"github.com/joho/godotenv"
	"golang.org/x/oauth2"
	"golang.org/x/oauth2/google"
	"gopkg.in/yaml.v3"
)

type Config struct {
	Server   ServerConfig   `yaml:"server"`
	Database DatabaseConfig `yaml:"database"`
	Redis    RedisConfig    `yaml:"redis"`
	JWT      JWTConfig      `yaml:"jwt"`
	OAuth    OAuthConfig    `yaml:"oauth"`
	Email    EmailConfig    `yaml:"email"`
	App      AppConfig      `yaml:"app"`
}

type ServerConfig struct {
	Host        string        `yaml:"host" env:"SERVER_HOST"`
	Port        int           `yaml:"port" env:"SERVER_PORT"`
	ReadTimeout time.Duration `yaml:"read_timeout" env:"SERVER_READ_TIMEOUT"`
	IdleTimeout time.Duration `yaml:"idle_timeout" env:"SERVER_IDLE_TIMEOUT"`
	Environment string        `yaml:"environment" env:"SERVER_ENVIRONMENT"`
}

type OAuthConfig struct {
	GitHub GitHubOAuthConfig `yaml:"github"`
	Google GoogleOAuthConfig `yaml:"google"`
}

type DatabaseConfig struct {
	DSN          string        `yaml:"dsn" env:"DB_DSN"`
	Host         string        `yaml:"host" env:"DB_HOST"`
	Port         int           `yaml:"port" env:"DB_PORT"`
	User         string        `yaml:"user" env:"DB_USER"`
	Password     string        `yaml:"password" env:"DB_PASSWORD"`
	Name         string        `yaml:"name" env:"DB_NAME"`
	SSLMode      string        `yaml:"ssl_mode" env:"DB_SSL_MODE"`
	MaxOpenConns int           `yaml:"max_open_conns"`
	MaxIdleConns int           `yaml:"max_idle_conns"`
	MaxLifetime  time.Duration `yaml:"max_lifetime"`
}

type RedisConfig struct {
	Host     string `yaml:"host" env:"REDIS_HOST"`
	Port     int    `yaml:"port" env:"REDIS_PORT"`
	Password string `yaml:"password" env:"REDIS_PASSWORD"`
	DB       int    `yaml:"db" env:"REDIS_DB"`
	PoolSize int    `yaml:"pool_size" env:"REDIS_POOL_SIZE"`
}

type JWTConfig struct {
	SecretKey          string        `yaml:"secret_key" env:"JWT_SECRET_KEY"`
	AccessTokenExpiry  time.Duration `yaml:"access_token_expiry"`
	RefreshTokenExpiry time.Duration `yaml:"refresh_token_expiry"`
	Issuer             string        `yaml:"issuer"`
	AllowedRefreshSkew time.Duration `yaml:"allowed_refresh_skew"`
}

type GitHubOAuthConfig struct {
	ClientID     string   `yaml:"client_id" env:"GITHUB_OAUTH_CLIENT_ID"`
	ClientSecret string   `yaml:"client_secret" env:"GITHUB_OAUTH_CLIENT_SECRET"`
	RedirectURL  string   `yaml:"redirect_url" env:"GITHUB_REDIRECT_URL"`
	Scopes       []string `yaml:"scopes"`
}
type GoogleOAuthConfig struct {
	ClientID     string   `yaml:"client_id" env:"GOOGLE_CLIENT_ID"`
	ClientSecret string   `yaml:"client_secret" env:"GOOGLE_CLIENT_SECRET"`
	RedirectURL  string   `yaml:"redirect_url" env:"GOOGLE_REDIRECT_URL"`
	Scopes       []string `yaml:"scopes"`
}

var GoogleOAuthConfigNew = &oauth2.Config{

	ClientID:     "1081104007674-t6jsu2nhjc528219r6gudvl41r79q56r.apps.googleusercontent.com",
	ClientSecret: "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",
	RedirectURL:  "http://localhost:5000/api/auth/google/callback",
	Scopes:       []string{"https://www.googleapis.com/auth/userinfo.email", "https://www.googleapis.com/auth/userinfo.profile"},
	Endpoint:     google.Endpoint,
}

type EmailConfig struct {
	Provider    string `yaml:"provider" env:"EMAIL_PROVIDER"`
	SMTPHost    string `yaml:"smtp_host" env:"EMAIL_SMTP_HOST"`
	SMTPPort    string `yaml:"smtp_port" env:"EMAIL_SMTP_PORT"`
	SMTPUser    string `yaml:"smtp_user" env:"EMAIL_SMTP_USER"`
	SMTPPass    string `yaml:"smtp_pass" env:"EMAIL_SMTP_PASS"`
	FromEmail   string `yaml:"from_email" env:"EMAIL_FROM_EMAIL"`
	FromName    string `yaml:"from_name" env:"EMAIL_FROM_NAME"`
	SendGridKey string `yaml:"sendgrid_key" env:"EMAIL_SENDGRID_KEY"`
}

type AppConfig struct {
	Name        string `yaml:"name"`
	Version     string `yaml:"version"`
	Environment string `yaml:"environment" env:"ENVIRONMENT"`
	BaseURL     string `yaml:"base_url" env:"BASE_URL"`
	FrontendURL string `yaml:"frontend_url" env:"FRONTEND_URL"`
	Debug       bool   `yaml:"debug" env:"DEBUG"`
}

var cfg *Config

func LoadConfig(configPath string) (*Config, error) {
	// Load .env file
	err := godotenv.Load()
	if err != nil {
		// Log the error but don't fail, as .env is not always required
		println("could not load .env file: " + err.Error())
	}

	config := &Config{}

	file, err := os.Open(configPath)
	if err != nil {
		return nil, err
	}
	defer func(file *os.File) {
		err := file.Close()
		if err != nil {

		}
	}(file)

	decoder := yaml.NewDecoder(file)
	if err := decoder.Decode(config); err != nil {
		return nil, err
	}

	// Override with environment variables
	overrideWithEnv(config)

	cfg = config
	return config, nil
}

func GetConfig() *Config {
	return cfg
}

func overrideWithEnv(config *Config) {
	if val := os.Getenv("SERVER_HOST"); val != "" {
		config.Server.Host = val
	}
	if val := os.Getenv("SERVER_PORT"); val != "" {
		if port, err := strconv.Atoi(val); err == nil {
			config.Server.Port = port
		}
	}
	if val := os.Getenv("ENVIRONMENT"); val != "" {
		config.Server.Environment = val
		config.App.Environment = val
	}

	// Database
	if val := os.Getenv("DB_HOST"); val != "" {
		config.Database.Host = val

	}
	if val := os.Getenv("DB_DSN"); val != "" {
		config.Database.DSN = val
	}
	if val := os.Getenv("DB_PORT"); val != "" {
		if port, err := strconv.Atoi(val); err == nil {
			config.Database.Port = port
		}
	}
	if val := os.Getenv("DB_USER"); val != "" {
		config.Database.User = val
	}
	if val := os.Getenv("DB_PASSWORD"); val != "" {
		config.Database.Password = val
	}
	if val := os.Getenv("DB_NAME"); val != "" {
		config.Database.Name = val
	}
	if val := os.Getenv("DB_SSL_MODE"); val != "" {
		config.Database.SSLMode = val
	}

	// Redis
	if val := os.Getenv("REDIS_HOST"); val != "" {
		config.Redis.Host = val
	}
	if val := os.Getenv("REDIS_PORT"); val != "" {
		if port, err := strconv.Atoi(val); err == nil {
			config.Redis.Port = port
		}
	}
	if val := os.Getenv("REDIS_PASSWORD"); val != "" {
		config.Redis.Password = val
	}
	if val := os.Getenv("REDIS_DB"); val != "" {
		if db, err := strconv.Atoi(val); err == nil {
			config.Redis.DB = db
		}
	}

	// JWT
	if val := os.Getenv("JWT_SECRET_KEY"); val != "" {
		config.JWT.SecretKey = val
	}

	// OAuth
	if val := os.Getenv("GITHUB_OAUTH_CLIENT_ID"); val != "" {
		config.OAuth.GitHub.ClientID = val
	}
	if val := os.Getenv("GITHUB_OAUTH_CLIENT_SECRET"); val != "" {
		config.OAuth.GitHub.ClientSecret = val
	}
	if val := os.Getenv("GITHUB_REDIRECT_URL"); val != "" {
		config.OAuth.GitHub.RedirectURL = val
	}

	if val := os.Getenv("GOOGLE_CLIENT_ID"); val != "" {
		config.OAuth.Google.ClientID = val
	}
	if val := os.Getenv("GOOGLE_CLIENT_SECRET"); val != "" {
		config.OAuth.Google.ClientSecret = val
	}
	if val := os.Getenv("GOOGLE_REDIRECT_URL"); val != "" {
		config.OAuth.Google.RedirectURL = val
	}

	// App
	if val := os.Getenv("BASE_URL"); val != "" {
		config.App.BaseURL = val
	}
	if val := os.Getenv("FRONTEND_URL"); val != "" {
		config.App.FrontendURL = val
	}
	if val := os.Getenv("DEBUG"); val == "true" {
		config.App.Debug = true
	}
}
