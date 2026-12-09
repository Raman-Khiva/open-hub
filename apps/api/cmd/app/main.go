package main

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"fmt"
	"io"
	"log"
	"net/http"
	"os"
	"strings"

	"time"

	"github.com/Raman-Khiva/openhub/internal/database"
	"github.com/gin-contrib/cors"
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
// target repos list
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
	ctx := context.Background()
	repos, err := Queries.GetRepos(ctx)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
	}

	c.JSON(http.StatusOK, repos)

}

// fetch issues from github
// func fetchIssues(c *gin.Context) {
// 	payload := map[string]any{
// 		"query": `query{
// 		 	repository(name : "prometheus", owner : "prometheus"){
// 					issues(states: OPEN){
// 						totalCount
// 					}
// 					languages(first : 20, orderBy:{field : SIZE, direction : DESC}){
// 						totalSize
// 						edges{
// 							size
// 							node{
// 							  name
// 							  color
// 							}
// 						}
// 					}

// 			}

// 			}
// 		`,
// 	}

// 	json, err := json.Marshal(payload)

// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": err.Error(),
// 		})
// 	}

// 	req, err := http.NewRequest("POST", "https://api.github.com/graphql", bytes.NewReader(json))

// 	req.Header.Set("Content-Type", "application/json")
// 	req.Header.Set("Authorization", "Bearer ")

// 	client := &http.Client{
// 		Timeout: time.Second * 10,
// 	}

// 	res, err := client.Do(req)

// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": err.Error(),
// 		})
// 	}

// 	data, err := io.ReadAll(res.Body)

// 	if err != nil {

// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": err.Error(),
// 		})
// 	}

// 	defer res.Body.Close()

// 	c.Data(http.StatusOK, "application/json", data)

// }

// callgithub
func callGithub(c *gin.Context) {

	payload := map[string]any{
		"query": `query {
			repository(name:"openwisp-radius", owner:"openwisp"){
				name
			 	description
				forkCount
			}}`,
	}

	body, err := json.Marshal(payload)
	if err != nil {
		println("error while json marshalling body")
	}

	req, err := http.NewRequest("POST", "https://api.github.com/graphql", bytes.NewReader(body))
	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", "Bearer ")

	client := &http.Client{
		Timeout: 10 * time.Second,
	}

	res, err := client.Do(req)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"Error": "Erron from github request",
		})
	}

	defer res.Body.Close()

	data, err := io.ReadAll(res.Body)
	if err != nil {
		return
	}

	c.Data(http.StatusOK, "application/json", data)
}

var Queries *database.Queries

// function fetch issues function
func fetchIssues() ([]byte, error) {

	ctx := context.Background()

	repos, err := Queries.GetRepos(ctx)

	if err != nil {
		return nil, err
	}

	var raw_query strings.Builder

	raw_query.WriteString("query {\n")

	for i, repo := range repos[:3] {
		fmt.Fprintf(&raw_query, `
			repo%d: repository(name: %q, owner: %q){
				issues(first:10, states: OPEN, filterBy: {since: "2026-07-01T00:00:00Z"} , orderBy:{field : UPDATED_AT , direction: DESC}){
					nodes {
					id
					title
					body
					url
					state
					createdAt
					updatedAt
					}
					pageInfo{
					hasNextPage
					endCursor
					}
				}
			}
		`, i, repo.Name, repo.Owner)
	}

	raw_query.WriteString("}")

	payload := map[string]any{
		"query": raw_query.String(),
	}

	body, err := json.Marshal(payload)
	if err != nil {
		return nil, err
	}

	req, err := http.NewRequest("POST", "https://api.github.com/graphql", bytes.NewReader(body))

	if err != nil {
		return nil, err
	}

	req.Header.Set("Content-Type", "application/json")
	req.Header.Set("Authorization", fmt.Sprintf("Bearer %s", os.Getenv("GITHUB_AUTH_TOKEN")))

	client := &http.Client{
		Timeout: time.Second * 20,
	}

	res, err := client.Do(req)

	if err != nil {
		return nil, err
	}

	data, err := io.ReadAll(res.Body)

	if err != nil {
		return nil, err
	}

	if res.StatusCode/100 != 2 {
		return nil, errors.New(string(data))
	}
	defer res.Body.Close()

	// var issues map[string]any

	// err = json.Unmarshal(data, &issues)

	// if err != nil {
	// 	return nil, err
	// }
	return data, nil
}

// function main fucntion
func main() {

	// create context
	ctx := context.Background()

	// connect database connect db connect
	pool, err := database.ConnectDB(ctx, os.Getenv("OPENHUB_DATABASE_URL"))

	if err != nil {
		log.Fatal(err)
	}

	// initialize database queries
	Queries = database.New(pool)

	router := gin.Default()

	router.Use(cors.Default())
	router.GET("/repos", getRepos)
	router.GET("/repos/details", callGithub)
	router.GET("/issues", func(c *gin.Context) {

		// call fetch issues
		issues, err := fetchIssues()
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"error": err.Error(),
			})
			log.Fatal(err)
		}

		c.Data(http.StatusOK, "application/json", issues)

	})
	// router.GET("/repos/issues", fetchIssues)

	router.GET("/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})
	router.Run(":5000")

}
