'use client'
import Link from "next/link"
import { ArrowRightIcon } from "lucide-react"
import { Badge } from "@workspace/ui/components/badge"
import { Button } from "@workspace/ui/components/button"
import { Card, CardContent, CardHeader, CardTitle } from "@workspace/ui/components/card"
import { useDispatch, useSelector } from "react-redux"
import { RootState } from "@/store/store"
import { actions } from "@/features/counter/counter.slice"

export default function Page() {

  const  count  = useSelector((state:RootState)=>state.counter.count);
  const dispatch = useDispatch();


  console.log(count)
  return (
    <main className="relative flex min-h-svh items-center justify-center overflow-hidden bg-background px-6 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,color-mix(in_oklch,var(--info),transparent_85%),transparent_40%),radial-gradient(circle_at_80%_10%,color-mix(in_oklch,var(--success),transparent_88%),transparent_35%),radial-gradient(circle_at_60%_80%,color-mix(in_oklch,var(--warning),transparent_90%),transparent_35%)]" />
      <Card className="relative z-10 w-full max-w-2xl ring-1 ring-border/70">
        <CardHeader className="space-y-2">
          <Badge className="w-fit" variant="outline">
            Landing page placeholder
          </Badge>
          <Button onClick={()=>dispatch(actions.increment())}>{count}</Button>
          <CardTitle className="text-3xl tracking-tight">Open Hub</CardTitle>
          <p className="max-w-xl text-sm text-muted-foreground">
            Root route is preserved for the future landing page. Workspace is ready and available now.
          </p>
        </CardHeader>
        <CardContent>
            <Link href="/workspace">
          <Button size="lg" className="w-full sm:w-auto">
            Open workspace
            <ArrowRightIcon />
          </Button>
            </Link>
        </CardContent>
      </Card>
    </main>
  )
}
