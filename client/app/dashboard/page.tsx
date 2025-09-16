'use client'
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Users, 
  Star, 
  GitPullRequest, 
  Activity,
  Clock,
  ArrowUpRight,
  Github,
  Calendar
} from "lucide-react";
import Link from "next/link";

const page = () => {
  const stats = [
    {
      title: "Total Contributions",
      value: "142",
      change: "+12%",
      icon: TrendingUp,
      color: "text-success",
    },
    {
      title: "Projects Tracked",
      value: "24",
      change: "+3",
      icon: Star,
      color: "text-primary",
    },
    {
      title: "Pull Requests",
      value: "18",
      change: "+5",
      icon: GitPullRequest,
      color: "text-info",
    },
    {
      title: "Active Streak",
      value: "7 days",
      change: "Best: 21",
      icon: Activity,
      color: "text-warning",
    },
  ];

  const recentActivity = [
    {
      type: "contribution",
      project: "react/react",
      description: "Added TypeScript definitions for new hooks",
      time: "2 hours ago",
      status: "merged"
    },
    {
      type: "star",
      project: "microsoft/vscode",
      description: "Starred the repository",
      time: "5 hours ago",
      status: "starred"
    },
    {
      type: "issue",
      project: "vercel/next.js",
      description: "Reported bug in App Router navigation",
      time: "1 day ago",
      status: "open"
    },
    {
      type: "pr",
      project: "tailwindcss/tailwindcss",
      description: "Fixed utility class generation",
      time: "2 days ago",
      status: "review"
    }
  ];

  const quickActions = [
    {
      title: "Discover Projects",
      description: "Find new projects to contribute to",
      href: "/discovery",
      icon: Github,
    },
    {
      title: "View Analytics",
      description: "See your contribution insights",
      href: "/analytics",
      icon: TrendingUp,
    },
    {
      title: "Manage Projects",
      description: "Track and organize your work",
      href: "/projects",
      icon: Star,
    },
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">page</h1>
            <p className="text-muted-foreground">Track your open source journey</p>
          </div>
          <Button asChild className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
            <Link href="/discovery">
              <ArrowUpRight className="mr-2 h-4 w-4" />
              Explore Projects
            </Link>
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card border-border/50 shadow-card hover:shadow-soft transition-all">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-foreground">{stat.title}</CardTitle>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                <p className="text-xs text-muted-foreground">
                  <span className={stat.color}>{stat.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Activity */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center">
                  <Activity className="mr-2 h-5 w-5" />
                  Recent Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentActivity.map((activity, index) => (
                    <div key={index} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-accent/30 transition-colors">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2"></div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center space-x-2">
                          <p className="text-sm font-medium text-foreground">{activity.project}</p>
                          <Badge 
                            variant={activity.status === 'merged' ? 'default' : 'secondary'} 
                            className="text-xs"
                          >
                            {activity.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{activity.description}</p>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="mr-1 h-3 w-3" />
                          {activity.time}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4 border-border hover:bg-accent/50">
                  View All Activity
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-6">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    asChild
                    className="w-full justify-start p-4 h-auto border border-border/50 hover:bg-accent/50 hover:border-border transition-all"
                  >
                    <Link href={action.href}>
                      <div className="flex items-start space-x-3">
                        <action.icon className="h-5 w-5 text-primary mt-0.5" />
                        <div className="text-left">
                          <div className="font-medium text-foreground">{action.title}</div>
                          <div className="text-xs text-muted-foreground">{action.description}</div>
                        </div>
                      </div>
                    </Link>
                  </Button>
                ))}
              </CardContent>
            </Card>

            {/* Contribution Calendar Preview */}
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground flex items-center">
                  <Calendar className="mr-2 h-5 w-5" />
                  This Week
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-1">
                  {Array.from({ length: 7 }).map((_, i) => (
                    <div
                      key={i}
                      className={`w-6 h-6 rounded-sm ${
                        Math.random() > 0.6
                          ? "bg-primary"
                          : Math.random() > 0.3
                          ? "bg-primary/50"
                          : "bg-muted"
                      }`}
                    />
                  ))}
                </div>
                <div className="flex justify-between text-xs text-muted-foreground mt-3">
                  <span>Mon</span>
                  <span>Sun</span>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-4 border-border hover:bg-accent/50" asChild>
                  <Link href="/analytics">View Full Calendar</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default page;