package main

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

// repo struct
type Repo struct {
	Owner  string   `json:"owner"`
	Name   string   `json:"name"`
	Labels []string `json:"labels,omitempty"` // client-side match; empty => DefaultLabels
}

// org struct
type Org struct {
	Name  string `json:"name"`
	Repos []Repo `json:"repos"`
}

// default lables
var DefaultLabels = []string{
	"good first issue", "good-first-issue", "help wanted",
	"beginner", "easy", "first-timers-only",
}

// GSoC-relevant repos, so run once and check the "not found" warnings.
// Not listed on purpose: Debian (GitLab/Salsa) and Wikimedia (Gerrit/Phabricator)
// are not on GitHub, and ML4Sci works from idea pages rather than issues.
// target repos
var TargetRepos = []Org{
	{Name: "CNCF", Repos: []Repo{
		{Owner: "argoproj", Name: "argo-cd"},
		{Owner: "prometheus", Name: "prometheus"},
		{Owner: "open-telemetry", Name: "opentelemetry-go"},
		{Owner: "meshery", Name: "meshery"},
		{Owner: "kubevela", Name: "kubevela"},
		{Owner: "karmada-io", Name: "karmada"},
	}},
	{Name: "Linux Foundation", Repos: []Repo{
		{Owner: "ossf", Name: "scorecard"},
		{Owner: "opentofu", Name: "opentofu"},
	}},
	{Name: "Apache", Repos: []Repo{
		{Owner: "apache", Name: "apisix"},
		{Owner: "apache", Name: "opendal"},
		{Owner: "apache", Name: "answer"},
		{Owner: "apache", Name: "airflow"},
	}},
	{Name: "MariaDB", Repos: []Repo{
		{Owner: "MariaDB", Name: "server"},
	}},
	{Name: "AboutCode", Repos: []Repo{
		{Owner: "aboutcode-org", Name: "scancode-toolkit"},
		{Owner: "aboutcode-org", Name: "vulnerablecode"},
		{Owner: "aboutcode-org", Name: "scancode.io"},
	}},
	{Name: "PSF", Repos: []Repo{
		{Owner: "pypa", Name: "pip"},
		{Owner: "psf", Name: "requests"},
		{Owner: "python", Name: "cpython"},
	}},
	{Name: "Rust Foundation", Repos: []Repo{
		{Owner: "rust-lang", Name: "cargo"},
		{Owner: "rust-lang", Name: "rust-clippy"},
		{Owner: "rust-lang", Name: "rustup"},
	}},
	{Name: "FOSSASIA", Repos: []Repo{
		{Owner: "fossasia", Name: "open-event-server"},
		{Owner: "fossasia", Name: "pslab-android"},
		{Owner: "fossasia", Name: "eventyay"},
	}},
	{Name: "OpenMRS", Repos: []Repo{
		{Owner: "openmrs", Name: "openmrs-core"},
		{Owner: "openmrs", Name: "openmrs-esm-core"},
		{Owner: "openmrs", Name: "openmrs-esm-patient-chart"},
	}},
	{Name: "Rocket.Chat", Repos: []Repo{
		{Owner: "RocketChat", Name: "Rocket.Chat"},
		{Owner: "RocketChat", Name: "Rocket.Chat.ReactNative"},
	}},
	{Name: "Jenkins", Repos: []Repo{
		{Owner: "jenkinsci", Name: "jenkins"},
		{Owner: "jenkinsci", Name: "helm-charts"},
		{Owner: "jenkinsci", Name: "docker"},
	}},
	{Name: "Eclipse", Repos: []Repo{
		{Owner: "eclipse-theia", Name: "theia"},
		{Owner: "eclipse-che", Name: "che"},
	}},
	{Name: "Mifos", Repos: []Repo{
		{Owner: "openMF", Name: "web-app"},
		{Owner: "openMF", Name: "mifos-mobile"},
		{Owner: "openMF", Name: "mobile-wallet"},
	}},
	{Name: "Zulip", Repos: []Repo{
		{Owner: "zulip", Name: "zulip"},
		{Owner: "zulip", Name: "zulip-flutter"},
		{Owner: "zulip", Name: "zulip-mobile"},
	}},
	{Name: "CERN-HSF", Repos: []Repo{
		{Owner: "root-project", Name: "root"},
		{Owner: "scikit-hep", Name: "uproot5"},
		{Owner: "scikit-hep", Name: "awkward"},
	}},
	{Name: "OSGeo", Repos: []Repo{
		{Owner: "OSGeo", Name: "gdal"},
		{Owner: "OSGeo", Name: "grass"},
		{Owner: "postgis", Name: "postgis"},
	}},
	{Name: "OpenWISP", Repos: []Repo{
		{Owner: "openwisp", Name: "openwisp-controller"},
		{Owner: "openwisp", Name: "openwisp-monitoring"},
		{Owner: "openwisp", Name: "openwisp-radius"},
	}},
}

// get repos fucntion  , get repos route function
func getRepos(c *gin.Context) {
	c.JSON(http.StatusOK, TargetRepos)
}

func main() {
	println("Hi there, here we go!")

	router := gin.Default()

	router.GET("/repos", getRepos)

	router.GET("/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})
	router.Run(":5000")

}
