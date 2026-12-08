"use client"

import { Fragment, useMemo, useState } from "react"
import {
  BadgeCheckIcon,
  CalendarIcon,
  CheckIcon,
  CircleAlertIcon,
  CircleCheckIcon,
  CircleXIcon,
  ClockIcon,
  GitMergeIcon,
  GitPullRequestIcon,
  LoaderCircleIcon,
  SearchIcon,
  SearchXIcon,
  TriangleAlertIcon,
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
  CONTRIBUTION_STAGES,
  contributionStageLabel,
  contributions,
  orgAvatarUrl,
  orgDisplayName,
  pluralize,
  projectMonogram,
  timeAgo,
  type ContributionEntry,
} from "../data"

type ContributionGroupId = "attention" | "progress" | "completed"
type StageFilter = "all" | ContributionGroupId
type KindFilter = "all" | ContributionEntry["kind"]

const kindTone: Record<
  ContributionEntry["kind"],
  "default" | "info" | "outline"
> = {
  PR: "default",
  Review: "info",
  Issue: "outline",
}

function stageTone(
  entry: ContributionEntry
): "success" | "warning" | "info" | "outline" {
  if (entry.state === "Merged") return "success"
  if (entry.state === "Closed") return "outline"
  return entry.needsAttention ? "warning" : "info"
}

function groupOf(entry: ContributionEntry): ContributionGroupId {
  if (entry.needsAttention) return "attention"
  return entry.state === "Open" ? "progress" : "completed"
}

const checksMeta: Record<
  NonNullable<ContributionEntry["checks"]>,
  {
    label: string
    className: string
    icon: React.ComponentType<{ className?: string }>
  }
> = {
  passing: {
    label: "CI passing",
    className: "text-success-foreground",
    icon: CircleCheckIcon,
  },
  failing: {
    label: "CI failing",
    className: "text-destructive-foreground",
    icon: CircleXIcon,
  },
  pending: {
    label: "CI pending",
    className: "text-warning-foreground",
    icon: LoaderCircleIcon,
  },
}

function StageStepper({ entry }: { entry: ContributionEntry }) {
  const steps = CONTRIBUTION_STAGES[entry.kind]
  const currentIndex = Math.min(entry.stageIndex, steps.length - 1)
  const isClosed = entry.state === "Closed"

  return (
    <ol
      className="flex items-start"
      aria-label={`${entry.kind} progress — currently at ${contributionStageLabel(entry)}`}
    >
      {steps.map((label, index) => {
        const isLast = index === steps.length - 1
        const isCurrent = index === currentIndex && entry.state === "Open"
        const isTerminal = index === currentIndex && entry.state !== "Open"
        const completed = index < currentIndex || isTerminal
        const connectorClassName =
          completed && !isClosed ? "bg-success" : "bg-border"

        const dotClassName = isClosed
          ? "bg-muted text-muted-foreground"
          : completed
            ? "bg-success text-white"
            : isCurrent
              ? entry.needsAttention
                ? "bg-warning text-white"
                : "bg-info text-white ring-4 ring-info/15"
              : "bg-background text-muted-foreground ring-1 ring-border"

        return (
          <Fragment key={label}>
            <li
              className="flex w-[72px] shrink-0 flex-col items-center gap-2 text-center"
              aria-current={isCurrent ? "step" : undefined}
            >
              <span
                className={`flex size-6 items-center justify-center rounded-full ${dotClassName}`}
              >
                {completed && !(isClosed && isTerminal) ? (
                  <CheckIcon className="size-3.5" />
                ) : isCurrent ? (
                  entry.needsAttention ? (
                    <TriangleAlertIcon className="size-3.5" />
                  ) : (
                    <span className="size-2 rounded-full bg-white" />
                  )
                ) : isClosed && isTerminal ? (
                  <XIcon className="size-3.5" />
                ) : (
                  <span className="text-xs font-medium">{index + 1}</span>
                )}
              </span>
              <span
                className={`px-0.5 text-xs leading-tight ${
                  isCurrent || (isTerminal && !isClosed)
                    ? "font-semibold text-foreground"
                    : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </li>
            {!isLast ? (
              <li
                aria-hidden="true"
                className={`mt-[11px] h-0.5 min-w-4 flex-1 rounded-full ${connectorClassName}`}
              />
            ) : null}
          </Fragment>
        )
      })}
    </ol>
  )
}

function LinesChanged({ value }: { value: string }) {
  const [additions, deletions] = value.split("/").map((part) => part.trim())
  if (!additions || !deletions)
    return <span className="font-mono">{value}</span>
  return (
    <span className="font-mono">
      <span className="text-success-foreground">{additions}</span>{" "}
      <span className="text-muted-foreground">/</span>{" "}
      <span className="text-destructive-foreground">{deletions}</span>
    </span>
  )
}

function ContributionCard({ entry }: { entry: ContributionEntry }) {
  const checks = entry.checks ? checksMeta[entry.checks] : undefined
  const ChecksIcon = checks?.icon
  const isDone = entry.state !== "Open"
  const cardClassName = entry.needsAttention
    ? "ring-warning/60 hover:bg-accent/20"
    : isDone
      ? "bg-muted/40 ring-success/25 hover:bg-muted/60"
      : "ring-info/30 hover:bg-accent/20"

  return (
    <Card className={`ring-1 transition-colors ${cardClassName}`}>
      <CardHeader>
        <div className="flex flex-wrap items-center gap-2">
          <Badge size="lg" variant={kindTone[entry.kind]}>
            {entry.kind}
          </Badge>
          <Badge size="lg" variant={stageTone(entry)}>
            {contributionStageLabel(entry)}
          </Badge>
          <div className="ml-auto flex items-center gap-1.5 text-sm text-muted-foreground">
            <Avatar className="size-5 bg-info/14 text-[9px] font-semibold text-info-foreground">
              <AvatarImage src={orgAvatarUrl(entry.org)} alt="" />
              <AvatarFallback className="bg-transparent">
                {projectMonogram(orgDisplayName(entry.org))}
              </AvatarFallback>
            </Avatar>
            <span className="font-medium text-foreground/80">
              {orgDisplayName(entry.org)}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">
              {entry.org}/{entry.repo}
            </span>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <div>
          <h3
            className={`text-lg leading-snug font-semibold ${isDone ? "text-foreground/85" : ""}`}
          >
            {entry.title}
          </h3>
          <p className="mt-1.5 text-base leading-relaxed text-muted-foreground">
            {entry.impact}
          </p>
        </div>
        <StageStepper entry={entry} />
      </CardContent>

      <CardFooter className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-muted-foreground">
          <span
            className="inline-flex items-center gap-1.5"
            suppressHydrationWarning
          >
            <CalendarIcon className="size-4" />
            Opened {timeAgo(entry.createdAt)}
          </span>
          <span
            className="inline-flex items-center gap-1.5"
            suppressHydrationWarning
          >
            <ClockIcon className="size-4" />
            Updated {timeAgo(entry.updatedAt)}
          </span>
          {entry.linesChanged ? (
            <LinesChanged value={entry.linesChanged} />
          ) : null}
          {checks && ChecksIcon ? (
            <span
              className={`inline-flex items-center gap-1.5 ${checks.className}`}
            >
              <ChecksIcon className="size-4" />
              {checks.label}
            </span>
          ) : null}
          {entry.approvals && entry.approvals > 0 ? (
            <span className="inline-flex items-center gap-1.5">
              <BadgeCheckIcon className="size-4" />
              {pluralize(entry.approvals, "approval")}
            </span>
          ) : null}
        </div>
        <p
          className={`inline-flex items-center gap-1.5 text-sm ${
            entry.needsAttention
              ? "font-medium text-warning-foreground"
              : "text-muted-foreground"
          }`}
        >
          {entry.needsAttention ? (
            <CircleAlertIcon className="size-4 shrink-0" />
          ) : null}
          {entry.stageNote}
        </p>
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

const byUpdatedDesc = (a: ContributionEntry, b: ContributionEntry) =>
  new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()

export function ContributionsExplorer() {
  const [query, setQuery] = useState("")
  const [kind, setKind] = useState<KindFilter>("all")
  const [stage, setStage] = useState<StageFilter>("all")

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return contributions.filter((entry) => {
      if (kind !== "all" && entry.kind !== kind) return false
      if (stage !== "all" && groupOf(entry) !== stage) return false
      if (needle) {
        const haystack = [
          entry.title,
          entry.impact,
          entry.stageNote,
          contributionStageLabel(entry),
          entry.kind,
          orgDisplayName(entry.org),
          entry.org,
          entry.repo,
        ]
          .join(" ")
          .toLowerCase()
        if (!haystack.includes(needle)) return false
      }
      return true
    })
  }, [query, kind, stage])

  const hasActiveFilters =
    query.trim() !== "" || kind !== "all" || stage !== "all"

  const clearFilters = () => {
    setQuery("")
    setKind("all")
    setStage("all")
  }

  const groups: {
    id: ContributionGroupId
    title: string
    description: string
    icon: React.ComponentType<{ className?: string }>
    tileClassName: string
    badgeVariant: "warning" | "info" | "success"
    items: ContributionEntry[]
  }[] = [
    {
      id: "attention",
      title: "Needs your action",
      description: "Changes requested or reviews waiting on you",
      icon: CircleAlertIcon,
      tileClassName: "bg-warning/12 text-warning-foreground",
      badgeVariant: "warning",
      items: filtered
        .filter((entry) => groupOf(entry) === "attention")
        .sort(byUpdatedDesc),
    },
    {
      id: "progress",
      title: "In progress",
      description: "Open contributions moving through their stages",
      icon: GitPullRequestIcon,
      tileClassName: "bg-info/12 text-info-foreground",
      badgeVariant: "info",
      items: filtered
        .filter((entry) => groupOf(entry) === "progress")
        .sort(byUpdatedDesc),
    },
    {
      id: "completed",
      title: "Completed",
      description: "Merged or closed contributions",
      icon: GitMergeIcon,
      tileClassName: "bg-success/12 text-success-foreground",
      badgeVariant: "success",
      items: filtered
        .filter((entry) => groupOf(entry) === "completed")
        .sort(byUpdatedDesc),
    },
  ]

  const kindOptions: { value: KindFilter; label: string }[] = [
    { value: "all", label: "All types" },
    { value: "PR", label: "PR" },
    { value: "Review", label: "Review" },
    { value: "Issue", label: "Issue" },
  ]

  const stageOptions: { value: StageFilter; label: string }[] = [
    { value: "all", label: "All stages" },
    { value: "attention", label: "Needs your action" },
    { value: "progress", label: "In progress" },
    { value: "completed", label: "Completed" },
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
                placeholder="Search contributions, repositories, stages…"
                aria-label="Search contributions"
              />
            </div>
            <FilterSelect
              label="Type"
              value={kind}
              onChange={setKind}
              options={kindOptions}
              triggerClassName="w-[128px]"
            />
            <FilterSelect
              label="Stage"
              value={stage}
              onChange={setStage}
              options={stageOptions}
              triggerClassName="w-[184px]"
            />
            <p className="ml-auto text-xs whitespace-nowrap text-muted-foreground">
              Showing {filtered.length} of {contributions.length} contributions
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
        <div className="space-y-10">
          {groups
            .filter((group) => group.items.length > 0)
            .map((group) => {
              const Icon = group.icon
              return (
                <section
                  key={group.id}
                  aria-labelledby={`contributions-${group.id}`}
                >
                  <div className="mb-3.5 flex items-center gap-2.5">
                    <span className={`rounded-md p-2 ${group.tileClassName}`}>
                      <Icon className="size-4" />
                    </span>
                    <h2
                      id={`contributions-${group.id}`}
                      className="text-base font-semibold"
                    >
                      {group.title}
                    </h2>
                    <Badge variant={group.badgeVariant}>
                      {group.items.length}
                    </Badge>
                    <p className="hidden text-sm text-muted-foreground sm:block">
                      {group.description}
                    </p>
                  </div>
                  <div className="space-y-3.5">
                    {group.items.map((entry) => (
                      <ContributionCard key={entry.id} entry={entry} />
                    ))}
                  </div>
                </section>
              )
            })}
        </div>
      ) : (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchXIcon />
            </EmptyMedia>
            <EmptyTitle>No contributions match your filters</EmptyTitle>
            <EmptyDescription>
              Try a different search term, or clear the filters to see all your
              contributions.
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
