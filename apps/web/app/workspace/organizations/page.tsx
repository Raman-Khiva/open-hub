import { Building2Icon, CircleAlertIcon, GitForkIcon, RefreshCwIcon, ShieldCheckIcon, StarIcon } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"
import { repositories } from "../data"

function minutesAgo(iso: string) {
  const syncedAt = new Date(iso).getTime()
  const now = Date.now()
  const elapsed = Math.max(0, now - syncedAt)
  return Math.floor(elapsed / (1000 * 60))
}

export default function OrganizationsPage() {
  const tracked = repositories.length
  const watching = repositories.filter((repo) => repo.watching).length

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8">
      <header className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-heading text-2xl font-semibold tracking-tight">Organizations and Repositories</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage connected organizations, watch repositories, and control where issue recommendations are sourced.
          </p>
        </div>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            <RefreshCwIcon />
            Sync all
          </Button>
          <Button size="sm">
            <Building2Icon />
            Connect organization
          </Button>
        </div>
      </header>

      <div className="mb-5 grid gap-3 md:grid-cols-3">
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Tracked repositories</p>
              <p className="mt-1 text-2xl font-semibold">{tracked}</p>
            </div>
            <GitForkIcon className="size-4 text-info-foreground" />
          </CardContent>
        </Card>
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Watch enabled</p>
              <p className="mt-1 text-2xl font-semibold">{watching}</p>
            </div>
            <ShieldCheckIcon className="size-4 text-success-foreground" />
          </CardContent>
        </Card>
        <Card className="ring-1 ring-border/70">
          <CardContent className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Needs attention</p>
              <p className="mt-1 text-2xl font-semibold">1</p>
            </div>
            <CircleAlertIcon className="size-4 text-warning-foreground" />
          </CardContent>
        </Card>
      </div>

      <Card className="ring-1 ring-border/70">
        <CardHeader>
          <CardTitle className="text-base">Repository Controls</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {repositories.map((repo, index) => (
            <div key={repo.id}>
              <article className="grid gap-3 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
                <div>
                  <p className="font-medium leading-tight">
                    {repo.org}/{repo.repo}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {repo.language} · {repo.openIssues} open issues · synced {minutesAgo(repo.syncedAt)}m ago
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <Badge variant="outline">{repo.language}</Badge>
                    <Badge variant={repo.watching ? "success" : "outline"}>{repo.watching ? "Watching" : "Paused"}</Badge>
                    <Badge variant="info">
                      <StarIcon className="size-3" />
                      {repo.stars}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline">
                    Configure
                  </Button>
                  <Button size="sm" variant={repo.watching ? "ghost" : "default"}>
                    {repo.watching ? "Pause" : "Watch"}
                  </Button>
                </div>
              </article>
              {index < repositories.length - 1 ? <Separator className="mt-4" /> : null}
            </div>
          ))}
        </CardContent>
      </Card>
    </section>
  )
}
