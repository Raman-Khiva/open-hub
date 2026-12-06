import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
import { 
  TrendingUp, 
  Calendar, 
  Target, 
  Award,
  GitCommit,
  Star,
  Users,
  Clock
} from "lucide-react";

const page = () => {
  // Mock data for charts and page
  const contributionData = Array.from({ length: 52 }, (_, i) => ({
    week: i + 1,
    contributions: Math.floor(Math.random() * 15) + 1
  }));

  const languageStats = [
    { language: "TypeScript", percentage: 45, color: "bg-blue-500" },
    { language: "JavaScript", percentage: 30, color: "bg-yellow-500" },
    { language: "Python", percentage: 15, color: "bg-green-500" },
    { language: "CSS", percentage: 10, color: "bg-purple-500" }
  ];

  const achievements = [
    {
      title: "First Contribution",
      description: "Made your first open source contribution",
      icon: GitCommit,
      earned: true,
      date: "3 months ago"
    },
    {
      title: "Consistent Contributor",
      description: "Contributed for 7 days in a row",
      icon: Calendar,
      earned: true,
      date: "1 month ago"
    },
    {
      title: "Community Star",
      description: "Received 50+ stars across projects",
      icon: Star,
      earned: true,
      date: "2 weeks ago"
    },
    {
      title: "Master Contributor",
      description: "Made 100+ contributions",
      icon: Award,
      earned: false,
      progress: 68
    }
  ];

  const monthlyStats = [
    { month: "Jan", contributions: 12, prs: 3, issues: 5 },
    { month: "Feb", contributions: 18, prs: 5, issues: 2 },
    { month: "Mar", contributions: 25, prs: 8, issues: 4 },
    { month: "Apr", contributions: 32, prs: 12, issues: 6 },
    { month: "May", contributions: 28, prs: 9, issues: 3 },
    { month: "Jun", contributions: 35, prs: 15, issues: 8 }
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">page</h1>
          <p className="text-muted-foreground">Track your open source contribution journey</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-card border-border/50 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Total Contributions</CardTitle>
              <TrendingUp className="h-4 w-4 text-success" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">142</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-success">+12%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Active Streak</CardTitle>
              <Calendar className="h-4 w-4 text-warning" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">7 days</div>
              <p className="text-xs text-muted-foreground">
                Best streak: <span className="text-warning">21 days</span>
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Pull Requests</CardTitle>
              <Target className="h-4 w-4 text-info" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">52</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-success">45 merged</span>, 7 pending
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-card border-border/50 shadow-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-foreground">Impact Score</CardTitle>
              <Award className="h-4 w-4 text-primary" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">2,847</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-primary">Top 15%</span> of contributors
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contribution Calendar */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Contribution Activity</CardTitle>
                <p className="text-muted-foreground">Your contribution activity over the past year</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Simplified contribution calendar */}
                  <div className="grid grid-cols-52 gap-1">
                    {Array.from({ length: 365 }).map((_, i) => {
                      const intensity = Math.random();
                      let bgColor = "bg-muted";
                      if (intensity > 0.7) bgColor = "bg-primary";
                      else if (intensity > 0.5) bgColor = "bg-primary/70";
                      else if (intensity > 0.3) bgColor = "bg-primary/40";
                      else if (intensity > 0.1) bgColor = "bg-primary/20";
                      
                      return (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-sm ${bgColor}`}
                          title={`${Math.floor(intensity * 10)} contributions`}
                        />
                      );
                    })}
                  </div>
                  
                  <div className="flex justify-between items-center text-xs text-muted-foreground">
                    <span>Jan</span>
                    <span>Apr</span>
                    <span>Jul</span>
                    <span>Oct</span>
                    <span>Dec</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                      <span>Less</span>
                      <div className="flex space-x-1">
                        <div className="w-3 h-3 rounded-sm bg-muted"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/20"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/40"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary/70"></div>
                        <div className="w-3 h-3 rounded-sm bg-primary"></div>
                      </div>
                      <span>More</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Language Breakdown */}
          <div className="space-y-6">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Languages</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {languageStats.map((lang, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-foreground">{lang.language}</span>
                      <span className="text-muted-foreground">{lang.percentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className={`${lang.color} h-2 rounded-full transition-all duration-300`}
                        style={{ width: `${lang.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Recent Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.slice(0, 3).map((achievement, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      achievement.earned ? "bg-primary/20" : "bg-muted"
                    }`}>
                      <achievement.icon className={`h-5 w-5 ${
                        achievement.earned ? "text-primary" : "text-muted-foreground"
                      }`} />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{achievement.title}</h4>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                      {achievement.earned ? (
                        <p className="text-xs text-success mt-1">Earned {achievement.date}</p>
                      ) : (
                        <div className="mt-2">
                          <div className="flex justify-between text-xs text-muted-foreground mb-1">
                            <span>Progress</span>
                            <span>{achievement.progress}%</span>
                          </div>
                          <div className="w-full bg-muted rounded-full h-1">
                            <div 
                              className="bg-primary h-1 rounded-full transition-all duration-300"
                              style={{ width: `${achievement.progress}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Monthly Breakdown */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-foreground">Monthly Breakdown</CardTitle>
            <p className="text-muted-foreground">Your activity patterns over the past 6 months</p>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {monthlyStats.map((stat, index) => (
                <div key={index} className="text-center space-y-2">
                  <h3 className="font-medium text-foreground">{stat.month}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center justify-center space-x-2">
                      <GitCommit className="h-3 w-3 text-success" />
                      <span className="text-sm text-muted-foreground">{stat.contributions}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Target className="h-3 w-3 text-info" />
                      <span className="text-sm text-muted-foreground">{stat.prs}</span>
                    </div>
                    <div className="flex items-center justify-center space-x-2">
                      <Users className="h-3 w-3 text-warning" />
                      <span className="text-sm text-muted-foreground">{stat.issues}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default page;