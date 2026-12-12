package issues

import (
	"context"

	"github.com/Raman-Khiva/openhub/internal/api/contract"
	"github.com/Raman-Khiva/openhub/internal/api/repos"
	"github.com/Raman-Khiva/openhub/internal/database"
	"github.com/Raman-Khiva/openhub/internal/store"
	"github.com/gin-gonic/gin"
)

func GetIssues(c *gin.Context) (int, error) {
	ctx := context.Background()
	page_limit := 25

	cursorQuery := c.Query("cursor")
	cursor, _ := repos.DecodeCursor(cursorQuery)

	issues, err := store.Queries.GetIssues(ctx, database.GetIssuesParams{
		CursorCreatedAt: cursor.CreatedAt,
		CursorID:        cursor.ID,
		PageLimit:       int32(page_limit) + 1,
	})

	if err != nil {
		return 500, err
	}

	hasMore := len(issues) > page_limit

	var response contract.IssuesResponse
	response.Meta.HasMore = hasMore

	if hasMore {
		issues = issues[:page_limit]
		lastIssue := issues[page_limit-1]
		cursor = repos.Cursor{
			CreatedAt: lastIssue.CreatedAt,
			ID:        lastIssue.ID,
		}
		encoded := repos.Encode(cursor)
		response.Meta.Cursor = &encoded
	}

	for _, issue := range issues {
		response.Data = append(response.Data, contract.Issue{
			CreatedAt: issue.ClosedAt.Time,
			Title:     issue.Title,
			Number:    int(issue.Number),
			Url:       issue.Url,
			GithubId:  issue.GithubID,
			Id:        issue.ID.String(),
			RepoId:    issue.RepoID.String(),
			State:     issue.State,
			UpdatedAt: issue.UpdatedAt.Time,
			Author:    &issue.Author.String,
			Body:      &issue.Body.String,
			ClosedAt:  &issue.ClosedAt.Time,
		})
	}

	c.JSON(200, response)

	return 200, nil
}
