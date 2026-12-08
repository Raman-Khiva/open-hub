"use client"

import { useMemo, useState } from "react"
import {
  ArrowUpRightIcon,
  CircleDotIcon,
  ClockIcon,
  FlameIcon,
  GitForkIcon,
  ScaleIcon,
  SearchIcon,
  SearchXIcon,
  StarIcon,
  XIcon,
} from "lucide-react"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@workspace/ui/components/avatar"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@workspace/ui/components/empty"
import { Input } from "@workspace/ui/components/input"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@workspace/ui/components/select"
import {
  formatCount,
  isPopularProject,
  languageColor,
  orgAvatarUrl,
  orgDisplayName,
  projectDisplayName,
  projectLogoUrl,
  projectMonogram,
  repositories,
  timeAgo,
  type RepositoryEntry,
} from "../data"

type WatchStatusFilter = "all" | "watching" | "paused"

function ProjectLogo({ repo }: { repo: RepositoryEntry }) {
  const name = projectDisplayName(repo)
  const logoUrl = projectLogoUrl(repo)
  const color = languageColor(repo.language)

  return (
    <Avatar
      className={`size-11 shrink-0 rounded-lg ring-1 ring-border ${logoUrl ? "bg-white" : ""}`}
      aria-label={`${name} logo`}
    >
      {logoUrl ? (
        <AvatarImage src={logoUrl} alt="" className="object-contain p-2" />
      ) : null}
      <AvatarFallback
        className={logoUrl ? "bg-white" : "text-sm font-semibold"}
        style={logoUrl ? undefined : { backgroundColor: `${color}1a`, color }}
      >
        {logoUrl ? null : projectMonogram(name)}
      </AvatarFallback>
    </Avatar>
  )
}

function OrgLogo({ repo }: { repo: RepositoryEntry }) {
  return (
    <Avatar className="size-[18px] shrink-0 bg-info/14 text-[8px] font-semibold text-info-foreground">
      <AvatarImage src={orgAvatarUrl(repo.org)} alt="" />
      <AvatarFallback className="bg-transparent">
        {projectMonogram(orgDisplayName(repo.org))}
      </AvatarFallback>
    </Avatar>
  )
}

function MetaItem({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <span className="inline-flex items-center gap-1.5" title={label}>
      {children}
    </span>
  )
}

function RepoCard({ repo }: { repo: RepositoryEntry }) {
  const name = projectDisplayName(repo)
  const repoUrl = `https://github.com/${repo.org}/${repo.repo}`
  const visibleTopics = repo.topics.slice(0, 3)

  return (
    <Card className="h-full ring-1 ring-border/70 transition-colors hover:bg-accent/20">
      <CardHeader>
        <div className="flex items-start gap-3">
          <ProjectLogo repo={repo} />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-w-0 items-center gap-1"
              >
                <CardTitle className="truncate text-lg leading-tight font-semibold group-hover:underline">
                  {name}
                </CardTitle>
                <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground" />
              </a>
              {isPopularProject(repo) ? (
                <Badge size="sm" variant="warning" className="shrink-0">
                  <FlameIcon className="size-3" />
                  Popular
                </Badge>
              ) : null}
            </div>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
              <OrgLogo repo={repo} />
              <span className="font-medium text-foreground/80">
                {orgDisplayName(repo.org)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate font-mono">
                {repo.org}/{repo.repo}
              </span>
            </div>
          </div>
          <Badge
            variant={repo.watching ? "success" : "outline"}
            className="shrink-0"
          >
            {repo.watching ? "Watching" : "Paused"}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-3">
        <p className="line-clamp-2 min-h-10 text-sm text-muted-foreground">
          {repo.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
          <MetaItem label={`${repo.language}`}>
            <span
              className="size-2.5 rounded-full"
              style={{ backgroundColor: languageColor(repo.language) }}
            />
            {repo.language}
          </MetaItem>
          <MetaItem label={`${repo.stars.toLocaleString()} stars`}>
            <StarIcon className="size-3.5" />
            {formatCount(repo.stars)}
          </MetaItem>
          <MetaItem label={`${repo.forks.toLocaleString()} forks`}>
            <GitForkIcon className="size-3.5" />
            {formatCount(repo.forks)}
          </MetaItem>
          <MetaItem label={`${repo.openIssues.toLocaleString()} open issues`}>
            <CircleDotIcon className="size-3.5" />
            {formatCount(repo.openIssues)} open
          </MetaItem>
          <MetaItem label={`License: ${repo.license}`}>
            <ScaleIcon className="size-3.5" />
            {repo.license}
          </MetaItem>
        </div>

        {visibleTopics.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5">
            {visibleTopics.map((topic) => (
              <Badge key={topic} size="sm" variant="secondary">
                {topic}
              </Badge>
            ))}
            {repo.topics.length > visibleTopics.length ? (
              <span className="text-xs text-muted-foreground">
                +{repo.topics.length - visibleTopics.length} more
              </span>
            ) : null}
          </div>
        ) : null}
      </CardContent>

      <CardFooter className="mt-auto flex items-center justify-between gap-2">
        <span
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"
          suppressHydrationWarning
        >
          <ClockIcon className="size-3.5" />
          Synced {timeAgo(repo.syncedAt)}
        </span>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline">
            Configure
          </Button>
          <Button size="sm" variant={repo.watching ? "ghost" : "default"}>
            {repo.watching ? "Pause" : "Watch"}
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

function FilterSelect<T extends string>({
  label,
  value,
  onChange,
  options,
  triggerClassName,
}: {
  label: string
  value: T
  onChange: (value: T) => void
  options: readonly { value: T; label: string }[]
  triggerClassName?: string
}) {
  const items = Object.fromEntries(
    options.map((option) => [option.value, option.label])
  )

  return (
    <div className="flex items-center gap-1.5">
      <span className="text-xs font-medium whitespace-nowrap text-muted-foreground">
        {label}
      </span>
      <Select
        value={value}
        items={items}
        onValueChange={(nextValue) => {
          if (nextValue) onChange(nextValue as T)
        }}
      >
        <SelectTrigger className={triggerClassName} aria-label={label}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            {options.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  )
}

export function OrganizationsExplorer() {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState<WatchStatusFilter>("all")
  const [org, setOrg] = useState<string>("all")
  const [projectFilter, setProjectFilter] = useState<"all" | "popular">("all")

  const orgs = useMemo(
    () =>
      [
        ...new Map(
          repositories.map((repo) => [repo.org, orgDisplayName(repo.org)])
        ),
      ].sort((a, b) => a[1].localeCompare(b[1])),
    []
  )

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return repositories.filter((repo) => {
      if (status === "watching" && !repo.watching) return false
      if (status === "paused" && repo.watching) return false
      if (org !== "all" && repo.org !== org) return false
      if (projectFilter === "popular" && !isPopularProject(repo)) return false
      if (needle) {
        const haystack = [
          projectDisplayName(repo),
          orgDisplayName(repo.org),
          repo.org,
          repo.repo,
          repo.description,
          repo.language,
          ...repo.topics,
        ]
          .join(" ")
          .toLowerCase()
        if (!haystack.includes(needle)) return false
      }
      return true
    })
  }, [query, status, org, projectFilter])

  const hasActiveFilters =
    query.trim() !== "" ||
    status !== "all" ||
    org !== "all" ||
    projectFilter !== "all"

  const clearFilters = () => {
    setQuery("")
    setStatus("all")
    setOrg("all")
    setProjectFilter("all")
  }

  const statusOptions: { value: WatchStatusFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "watching", label: "Watching" },
    { value: "paused", label: "Paused" },
  ]
  const orgOptions = [
    { value: "all", label: "All organizations" },
    ...orgs.map(([slug, name]) => ({ value: slug, label: name })),
  ]
  const projectOptions: { value: "all" | "popular"; label: string }[] = [
    { value: "all", label: "All projects" },
    { value: "popular", label: "Popular only" },
  ]

  return (
    <div className="space-y-4">
      <Card className="ring-1 ring-border/70">
        <CardContent>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5">
            <div className="relative min-w-[180px] flex-1">
              <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search projects, organizations, topics…"
                aria-label="Search projects"
              />
            </div>
            <FilterSelect
              label="Status"
              value={status}
              onChange={setStatus}
              options={statusOptions}
              triggerClassName="w-[122px]"
            />
            <FilterSelect
              label="Organization"
              value={org}
              onChange={setOrg}
              options={orgOptions}
              triggerClassName="w-[158px]"
            />
            <FilterSelect
              label="Project"
              value={projectFilter}
              onChange={setProjectFilter}
              options={projectOptions}
              triggerClassName="w-[138px]"
            />
            <p className="ml-auto text-xs whitespace-nowrap text-muted-foreground">
              Showing {filtered.length} of {repositories.length} projects
            </p>
            {hasActiveFilters ? (
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={clearFilters}
              >
                <XIcon />
                Clear filters
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>

      {filtered.length > 0 ? (
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          {filtered.map((repo) => (
            <RepoCard key={repo.id} repo={repo} />
          ))}
        </div>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No projects match your filters</EmptyTitle>
            <EmptyDescription>
              Try a different search term, or clear the filters to see all
              tracked projects.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={clearFilters}
            >
              Clear filters
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
