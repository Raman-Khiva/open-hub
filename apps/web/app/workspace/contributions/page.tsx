import {
  CircleAlertIcon,
  GitMergeIcon,
  GitPullRequestIcon,
  HistoryIcon,
} from "lucide-react"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent } from "@workspace/ui/components/card"
import { contributions, pluralize, type ContributionEntry } from "../data"
import { ContributionsExplorer } from "./contributions-explorer"

export default function ContributionsPage() {
  const mergedCount = contributions.filter(
    (entry) => entry.state === "Merged"
  ).length
  const finishedCount = contributions.filter(
    (entry) => entry.state !== "Open"
  ).length
  const openCount = contributions.filter(
    (entry) => entry.state === "Open"
  ).length
  const attentionCount = contributions.filter(
    (entry) => entry.needsAttention
  ).length
  const openReviewCount = contributions.filter(
    (entry) => entry.kind === "Review" && entry.state === "Open"
  ).length
  const mergeRate =
    finishedCount > 0 ? Math.round((mergedCount / finishedCount) * 100) : 0

  const kindCounts = contributions.reduce<
    Record<ContributionEntry["kind"], number>
  >((counts, entry) => ({ ...counts, [entry.kind]: counts[entry.kind] + 1 }), {
    PR: 0,
    Issue: 0,
    Review: 0,
  })

  const stats: {
    label: string
    value: number
    hint: string
    icon: React.ComponentType<{ className?: string }>
    tileClassName: string
    progress?: number
    progressLabel?: string
  }[] = [
    {
      label: "Total contributions",
      value: contributions.length,
      hint: `${pluralize(kindCounts.PR, "PR")} · ${pluralize(kindCounts.Review, "review")} · ${pluralize(kindCounts.Issue, "issue")}`,
      icon: HistoryIcon,
      tileClassName: "bg-info/12 text-info-foreground",
    },
    {
      label: "Merged",
      value: mergedCount,
      hint: `${mergeRate}% of finished work`,
      icon: GitMergeIcon,
      tileClassName: "bg-success/12 text-success-foreground",
      progress: mergeRate,
      progressLabel: `${mergeRate}% merge rate`,
    },
    {
      label: "In progress",
      value: openCount,
      hint: pluralize(openReviewCount, "open review"),
      icon: GitPullRequestIcon,
      tileClassName: "bg-warning/12 text-warning-foreground",
    },
    {
      label: "Needs your action",
      value: attentionCount,
      hint: attentionCount > 0 ? "Waiting on you" : "All caught up",
      icon: CircleAlertIcon,
      tileClassName: "bg-destructive/12 text-destructive-foreground",
    },
  ]

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Your Contribution Workspace
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Every PR, review and issue — its current stage, what happens next,
            and the impact it delivered.
          </p>
        </div>
        <Button size="sm">
          <GitPullRequestIcon />
          New contribution note
        </Button>
      </header>

      <div className="mb-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card
              key={stat.label}
              size="sm"
              className="bg-gradient-to-br from-card to-card/50 ring-1 ring-border/70"
            >
              <CardContent className="flex flex-1 flex-col gap-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs text-muted-foreground">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-2xl font-semibold tabular-nums">
                      {stat.value}
                    </p>
                  </div>
                  <div className={`rounded-md p-2 ${stat.tileClassName}`}>
                    <Icon className="size-4" />
                  </div>
                </div>
                <div className="mt-auto space-y-2">
                  <p className="text-xs text-muted-foreground">{stat.hint}</p>
                  {stat.progress !== undefined ? (
                    <div
                      className="h-1.5 overflow-hidden rounded-full bg-muted"
                      role="progressbar"
                      aria-valuenow={stat.progress}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={stat.progressLabel ?? `${stat.progress}%`}
                    >
                      <div
                        className="h-full rounded-full bg-success"
                        style={{ width: `${stat.progress}%` }}
                      />
                    </div>
                  ) : null}
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <ContributionsExplorer />
    </section>
  )
}
