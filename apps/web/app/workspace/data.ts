export type IssueCategory = "Frontend" | "Backend" | "DevOps" | "Docs" | "AI/ML"

export type IssueDifficulty = "Good First Issue" | "Intermediate" | "Advanced"

export type IssueCard = {
  id: number
  title: string
  summary: string
  org: string
  repo: string
  number: number
  openedAt: string
  category: IssueCategory
  labels: string[]
  skills: string[]
  difficulty: IssueDifficulty
  comments: number
  forks: number
  stars: number
  estHours: string
  match: number
}

export type ContributionEntry = {
  id: number
  kind: "PR" | "Issue" | "Review"
  title: string
  org: string
  repo: string
  state: "Merged" | "Closed" | "Open"
  createdAt: string
  linesChanged?: string
  impact: string
}

export type RepositoryEntry = {
  id: number
  org: string
  repo: string
  language: string
  stars: number
  openIssues: number
  syncedAt: string
  watching: boolean
}

export const issues: IssueCard[] = [
  {
    id: 1,
    title: "Refactor stale cache invalidation for issue recommendation endpoint",
    summary:
      "The matching endpoint currently invalidates all keys on every sync. Introduce scoped cache keys and add tests for selective invalidation.",
    org: "open-hub",
    repo: "api",
    number: 284,
    openedAt: "2026-12-01T10:12:00.000Z",
    category: "Backend",
    labels: ["help wanted", "performance", "typescript"],
    skills: ["Node.js", "Redis", "Testing"],
    difficulty: "Intermediate",
    comments: 6,
    forks: 18,
    stars: 112,
    estHours: "4-6h",
    match: 92,
  },
  {
    id: 2,
    title: "Improve keyboard navigation in issue filter command menu",
    summary:
      "Some filter combinations are not reachable with keyboard only. Align behavior with ARIA patterns and add regression coverage.",
    org: "open-hub",
    repo: "web",
    number: 317,
    openedAt: "2026-11-28T07:45:00.000Z",
    category: "Frontend",
    labels: ["a11y", "ui", "good first issue"],
    skills: ["React", "Accessibility", "Tailwind"],
    difficulty: "Good First Issue",
    comments: 12,
    forks: 9,
    stars: 112,
    estHours: "2-4h",
    match: 98,
  },
  {
    id: 3,
    title: "Containerize local worker with reproducible dev profile",
    summary:
      "Contributor onboarding requires multiple manual setup steps. Add a lightweight container profile and clear startup targets.",
    org: "open-hub",
    repo: "workers",
    number: 79,
    openedAt: "2026-11-24T16:22:00.000Z",
    category: "DevOps",
    labels: ["docker", "onboarding", "dx"],
    skills: ["Docker", "CI/CD", "Linux"],
    difficulty: "Intermediate",
    comments: 4,
    forks: 5,
    stars: 35,
    estHours: "3-5h",
    match: 85,
  },
  {
    id: 4,
    title: "Write contributor guide for triage workflow and label taxonomy",
    summary:
      "New contributors need a practical guide for triage flow, ownership rules, and label meaning across repositories.",
    org: "open-hub",
    repo: "docs",
    number: 41,
    openedAt: "2026-12-03T19:40:00.000Z",
    category: "Docs",
    labels: ["documentation", "triage", "community"],
    skills: ["Technical Writing", "GitHub", "Workflow Design"],
    difficulty: "Good First Issue",
    comments: 2,
    forks: 7,
    stars: 58,
    estHours: "2-3h",
    match: 88,
  },
  {
    id: 5,
    title: "Tune ranking model to reduce duplicate recommendations",
    summary:
      "Issue recommendations can repeat across sessions. Add diversity constraints and evaluate precision impact before rollout.",
    org: "open-hub",
    repo: "ranking",
    number: 132,
    openedAt: "2026-11-26T11:04:00.000Z",
    category: "AI/ML",
    labels: ["ml", "ranking", "experimentation"],
    skills: ["Python", "Feature Engineering", "Metrics"],
    difficulty: "Advanced",
    comments: 9,
    forks: 13,
    stars: 74,
    estHours: "6-10h",
    match: 79,
  },
]

export const contributions: ContributionEntry[] = [
  {
    id: 1,
    kind: "PR",
    title: "Add scoped cache invalidation for recommendation endpoints",
    org: "open-hub",
    repo: "api",
    state: "Merged",
    createdAt: "2026-12-04T08:20:00.000Z",
    linesChanged: "+312 / -74",
    impact: "Reduced stale feed incidents by 38%",
  },
  {
    id: 2,
    kind: "Review",
    title: "Accessibility pass for filter command menu",
    org: "open-hub",
    repo: "web",
    state: "Open",
    createdAt: "2026-12-05T14:00:00.000Z",
    impact: "Improved keyboard-only flow and focus visibility",
  },
  {
    id: 3,
    kind: "Issue",
    title: "Document org-level label taxonomy and triage guardrails",
    org: "open-hub",
    repo: "docs",
    state: "Closed",
    createdAt: "2026-11-30T12:10:00.000Z",
    impact: "Lowered duplicate issue labeling",
  },
  {
    id: 4,
    kind: "PR",
    title: "Add worker container profile and reproducible local targets",
    org: "open-hub",
    repo: "workers",
    state: "Merged",
    createdAt: "2026-11-29T17:50:00.000Z",
    linesChanged: "+198 / -31",
    impact: "Cut onboarding time for new contributors",
  },
]

export const repositories: RepositoryEntry[] = [
  {
    id: 1,
    org: "open-hub",
    repo: "web",
    language: "TypeScript",
    stars: 112,
    openIssues: 47,
    syncedAt: "2026-12-06T09:10:00.000Z",
    watching: true,
  },
  {
    id: 2,
    org: "open-hub",
    repo: "api",
    language: "TypeScript",
    stars: 96,
    openIssues: 31,
    syncedAt: "2026-12-06T08:58:00.000Z",
    watching: true,
  },
  {
    id: 3,
    org: "open-hub",
    repo: "ranking",
    language: "Python",
    stars: 74,
    openIssues: 14,
    syncedAt: "2026-12-06T08:42:00.000Z",
    watching: false,
  },
  {
    id: 4,
    org: "open-hub",
    repo: "docs",
    language: "MDX",
    stars: 58,
    openIssues: 19,
    syncedAt: "2026-12-06T08:34:00.000Z",
    watching: true,
  },
]
