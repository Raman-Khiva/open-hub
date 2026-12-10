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
	"github.com/jackc/pgx/v5/pgtype"
	"resty.dev/v3"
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

// github issue struct
type GitHubIssue struct {
	ID     string `json:"id"`
	Number int32  `json:"number"`
	Title  string `json:"title"`
	URL    string `json:"url"`
	State  string `json:"state"`
	Body   string `json:"body"`
	Author *struct {
		Login string `json:"login"`
	} `json:"author"`
	ClosedAt  *time.Time `json:"closedAt"`
	CreatedAt time.Time  `json:"createdAt"`
	UpdatedAt time.Time  `json:"updatedAt"`
}

// map github issue to database issue
func mapGithubToDBIssue(githubIssue GitHubIssue, repoId pgtype.UUID) database.UpsertIssuesParams {

	result := database.UpsertIssuesParams{
		RepoID:   repoId,
		GithubID: githubIssue.ID,
		Number:   githubIssue.Number,
		Title:    githubIssue.Title,
		Url:      githubIssue.URL,
		State:    githubIssue.State,
		CreatedAt: pgtype.Timestamptz{
			Time:  githubIssue.CreatedAt,
			Valid: true,
		},
		UpdatedAt: pgtype.Timestamptz{
			Time:  githubIssue.UpdatedAt,
			Valid: true,
		},
		Body: pgtype.Text{
			String: githubIssue.Body,
			Valid:  true,
		},
	}

	if githubIssue.Author != nil {
		result.Author = pgtype.Text{
			String: githubIssue.Author.Login,
			Valid:  true,
		}
	}

	// end map github issues to db issues end
	if githubIssue.ClosedAt != nil {
		result.ClosedAt = pgtype.Timestamptz{
			Time:  *githubIssue.ClosedAt,
			Valid: true,
		}
	}

	return result

}

// extra structs
type GraphQLResponse struct {
	Data map[string]Repository `json:"data"`
}

type Repository struct {
	Issues IssueConnection `json:"issues"`
}

type IssueConnection struct {
	Nodes []GitHubIssue `json:"nodes"`
}

// insert issues into db
func insertIssuesToDB(params []database.UpsertIssuesParams) (int64, error) {
	ctx := context.Background()
	batch := Queries.UpsertIssues(ctx, params)
	var count int64
	var batchErr error

	batch.Exec(func(i int, err error) {
		if err != nil {
			batchErr = errors.Join(batchErr, err)
			return
		}

		count++
	})

	if batchErr != nil {
		return 0, batchErr
	}

	return count, nil
}

func responseToDBParamas(res *GraphQLResponse, repoMap map[string]pgtype.UUID) []database.UpsertIssuesParams {

	var paramsSlice []database.UpsertIssuesParams
	for alias, repo := range res.Data {
		for _, issue := range repo.Issues.Nodes {
			params := mapGithubToDBIssue(issue, repoMap[alias])
			paramsSlice = append(paramsSlice, params)
		}
	}

	return paramsSlice
}

// function fetch issues function
func fetchIssuesFromGithub(repos *[]database.ListReposForSyncRow, start int) (int64, error) {

	end := min(start+3, len(*repos))
	ctx := context.Background()

	var raw_query strings.Builder

	raw_query.WriteString("query {\n")

	repoMap := make(map[string]pgtype.UUID)
	for i, repo := range (*repos)[start:end] {
		alias := fmt.Sprintf("repo%d", i)
		repoMap[alias] = repo.ID

		fmt.Fprintf(&raw_query, `
			%s: repository(name: %q, owner: %q){
			    				issues(first:100, states: OPEN, filterBy: {since: %q} , orderBy:{field : UPDATED_AT , direction: DESC}){
					nodes {
					id
					title
					number
					body
					url
					state
					createdAt
					updatedAt
					closedAt
					author{
					login

					}
					}

				}
			}
		`, alias, repo.Name, repo.Owner, repo.SyncedAt.Time.UTC().Format(time.RFC3339))
	}

	raw_query.WriteString("}")

	client := resty.New()
	defer client.Close()

	syncedAt := time.Now()
	res, err := client.R().
		SetAuthToken(os.Getenv("GITHUB_AUTH_TOKEN")).
		SetHeader("Content-Type", "application/json").
		SetBody(map[string]string{
			"query": raw_query.String(),
		}).
		Post("https://api.github.com/graphql")

	if err != nil {
		return 0, err
	}

	if res.IsStatusFailure() {
		return 0, errors.New("error from github")
	}

	log.Println(res.String())
	if res.StatusCode()/100 != 2 {
		return 0, errors.New(res.String())
	}

	var response GraphQLResponse

	err = json.Unmarshal(res.Bytes(), &response)
	if err != nil {
		return 0, err
	}

	paramsSlice := responseToDBParamas(&response, repoMap)
	count, err := insertIssuesToDB(paramsSlice)
	if err != nil {
		return 0, err
	}

	for _, id := range repoMap {
		err := Queries.UpdateSyncedAT(ctx, database.UpdateSyncedATParams{SyncedAt: pgtype.Timestamptz{Time: syncedAt, Valid: true}, ID: id})

		if err != nil {
			return 0, err
		}
	}

	//end fetch issues end
	log.Printf("inserted %d issues into database", count)
	return count, nil

}

// function sync issues worker fucntion
func syncIssuesWorker(ctx context.Context) {
	workerName := "<SYNC ISSUES WORKER> "
	log.Printf("%s Started Successfully.... %s", workerName, "\n")
	ticker := time.NewTicker(time.Second * 30)

	defer ticker.Stop()

	itr := 1

	for {
		log.Printf("%s Starting %d iteration.... \n", workerName, itr)
		repos, err := Queries.ListReposForSync(ctx)
		if err != nil {
			log.Printf("%s Failed to fetch repos for syncing issue from the database \n", workerName)
			log.Printf("%s %s", workerName, err.Error())
		}
		for j := 0; j < len(repos); j += 3 {
			if ctx.Err() != nil {
				return
			}
			count, err := fetchIssuesFromGithub(&repos, j)
			if err != nil {
				log.Println(err)
				log.Printf("%s Failed to fetch issues from github or insert to database %s", workerName, err.Error())
				continue
			}
			log.Printf("%s %d issues fetched from github and stored and saved to database! \n", workerName, count)
		}

		itr++

		select {
		case <-ctx.Done():
			log.Printf("%s Context is done Returning Now.... \n", workerName)
			return
		case <-ticker.C:

		}
	}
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

	syncIssuesWorker(ctx)
	router := gin.Default()

	router.Use(cors.Default())
	router.GET("/repos", getRepos)
	router.GET("/repos/details", callGithub)
	// router.GET("/issues", func(c *gin.Context) {

	// 	// call fetch issues
	// 	issues, err := fetchIssues()
	// 	if err != nil {
	// 		c.JSON(http.StatusInternalServerError, gin.H{
	// 			"error": err.Error(),
	// 		})
	// 		log.Fatal(err)
	// 	}
	// 	// c.JSON(http.StatusOK, issues)
	// 	c.Data(http.StatusOK, "application/json", issues)

	// })
	// router.GET("/repos/issues", fetchIssues)

	router.GET("/ping", func(c *gin.Context) {
		c.JSON(http.StatusOK, gin.H{
			"message": "pong",
		})
	})
	router.Run(":5000")

}
