import { CalendarIcon, CircleCheckBigIcon, GitPullRequestIcon, MessageSquareTextIcon, TrendingUpIcon } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"
import { contributions } from "../data"

const stateTone: Record<(typeof contributions)[number]["state"], "success" | "warning" | "outline"> = {
  Merged: "success",
  Open: "warning",
  Closed: "outline",
}

const kindTone: Record<(typeof contributions)[number]["kind"], "default" | "info" | "outline"> = {
  PR: "default",
  Review: "info",
  Issue: "outline",
}

function daysAgo(iso: string) {
  const createdAt = new Date(iso).getTime()
  const now = Date.now()
  const elapsed = Math.max(0, now - createdAt)
  return Math.floor(elapsed / (1000 * 60 * 60 * 24))
}

export default function ContributionsPage() {
  const mergedCount = contributions.filter((entry) => entry.state === "Merged").length
  const openCount = contributions.filter((entry) => entry.state === "Open").length

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">Your Contribution Workspace</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Track merged pull requests, active reviews, and issue ownership across all connected repositories.
          </p>
        </div>
        <Button size="sm">
          <GitPullRequestIcon />
          New contribution note
        </Button>
      </header>

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Merged this cycle</p>
              <p className="mt-1 text-2xl font-semibold">{mergedCount}</p>
            </div>
            <CircleCheckBigIcon className="size-4 text-success-foreground" />
          </CardContent>
        </Card>
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Open reviews</p>
              <p className="mt-1 text-2xl font-semibold">{openCount}</p>
            </div>
            <MessageSquareTextIcon className="size-4 text-info-foreground" />
          </CardContent>
        </Card>
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Velocity</p>
              <p className="mt-1 text-2xl font-semibold">+27%</p>
            </div>
            <TrendingUpIcon className="size-4 text-warning-foreground" />
          </CardContent>
        </Card>
      </div>

      <Card className="ring-1 ring-border/70">
        <CardHeader>
          <CardTitle className="text-base">Recent Activity</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {contributions.map((entry, index) => (
            <div key={entry.id}>
              <article className="grid gap-3 md:grid-cols-[minmax(0,1fr)_220px] md:items-center">
                <div className="space-y-2">
                  <div className="flex flex-wrap gap-2">
                    <Badge variant={kindTone[entry.kind]}>{entry.kind}</Badge>
                    <Badge variant={stateTone[entry.state]}>{entry.state}</Badge>
                  </div>
                  <h3 className="font-medium leading-snug">{entry.title}</h3>
                  <p className="text-sm text-muted-foreground">{entry.impact}</p>
                </div>
                <div className="space-y-1 text-sm">
                  <p className="font-mono text-xs text-muted-foreground">
                    {entry.org}/{entry.repo}
                  </p>
                  <p className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <CalendarIcon className="size-3.5" />
                    {daysAgo(entry.createdAt)}d ago
                  </p>
                  {entry.linesChanged ? <p className="text-xs text-muted-foreground">{entry.linesChanged}</p> : null}
                </div>
              </article>
              {index < contributions.length - 1 ? <Separator className="mt-4" /> : null}
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}
