import {
  FilterToolbarSkeleton,
  PageHeaderSkeleton,
  RepoCardSkeleton,
  StatsRowSkeleton,
} from "../skeletons"

export default function Loading() {
  return (
    <section
      aria-busy="true"
      aria-label="Loading repositories"
      className="mx-auto w-full max-w-7xl px-4 py-6 md:px-8"
    >
      <PageHeaderSkeleton />

      <div className="mb-5">
        <StatsRowSkeleton />
      </div>

      <div className="space-y-4">
        <FilterToolbarSkeleton selects={3} />

        <div
          className="grid items-stretch gap-4 lg:grid-cols-2"
          aria-hidden="true"
        >
          {Array.from({ length: 4 }).map((_, index) => (
            <RepoCardSkeleton key={index} />
          ))}
        </div>
      </div>
      <span role="status" className="sr-only">
        Loading…
      </span>
    </section>
  )
}
