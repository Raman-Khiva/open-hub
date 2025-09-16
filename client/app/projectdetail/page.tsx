'use client'
import { useParams } from "next/navigation";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  Github, 
  Star, 
  GitFork, 
  ExternalLink, 
  BookmarkPlus,
  Users,
  Clock,
  AlertCircle,
  CheckCircle,
  MessageCircle,
  ArrowLeft
} from "lucide-react";
import Link from "next/link";

const ProjectDetailPage = () => {
  const { id } = useParams();

  // Mock project data - in real app would fetch based on ID
  const project = {
    name: "react/react",
    description: "The library for web and native user interfaces. A JavaScript library for building user interfaces with a focus on declarative programming and component-based architecture.",
    org: "Facebook",
    stars: "220k",
    forks: "45k",
    language: "JavaScript",
    category: "Frontend",
    openIssues: 892,
    lastCommit: "2 hours ago",
    difficulty: "Advanced",
    tags: ["hooks", "virtual-dom", "jsx", "components"],
    readme: "React is a JavaScript library for building user interfaces. It is maintained by Facebook and a community of individual developers and companies...",
    website: "https://react.dev",
    license: "MIT",
    contributors: 1547,
    weeklyDownloads: "20M"
  };

  const contributionOpportunities = [
    {
      type: "Good First Issue",
      title: "Add TypeScript definitions for new React 18 features",
      description: "Help improve TypeScript support by adding type definitions for concurrent features introduced in React 18.",
      difficulty: "Beginner",
      labels: ["good first issue", "typescript", "types"],
      comments: 5,
      assignee: null,
      created: "3 days ago"
    },
    {
      type: "Bug Fix",
      title: "Fix memory leak in useEffect cleanup",
      description: "There's a reported memory leak when components with useEffect are unmounted rapidly.",
      difficulty: "Intermediate", 
      labels: ["bug", "hooks", "useEffect"],
      comments: 12,
      assignee: null,
      created: "1 week ago"
    },
    {
      type: "Feature Request",
      title: "Add support for async components in Suspense",
      description: "Implement better support for async components within Suspense boundaries.",
      difficulty: "Advanced",
      labels: ["feature", "suspense", "async"],
      comments: 23,
      assignee: "gaearon",
      created: "2 weeks ago"
    },
    {
      type: "Documentation",
      title: "Update hooks documentation with real-world examples",
      description: "The current hooks documentation could use more practical, real-world examples.",
      difficulty: "Beginner",
      labels: ["documentation", "hooks", "examples"],
      comments: 8,
      assignee: null,
      created: "4 days ago"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-success bg-success/10";
      case "Intermediate": return "text-warning bg-warning/10";
      case "Advanced": return "text-destructive bg-destructive/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case "Good First Issue": return "text-success bg-success/10";
      case "Bug Fix": return "text-destructive bg-destructive/10";
      case "Feature Request": return "text-info bg-info/10";
      case "Documentation": return "text-warning bg-warning/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Back Button */}
        <Button variant="ghost" asChild className="text-muted-foreground hover:text-foreground">
          <Link href="/discovery">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Discovery
          </Link>
        </Button>

        {/* Project Header */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardHeader>
            <div className="flex justify-between items-start">
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Github className="h-8 w-8 text-foreground" />
                  <div>
                    <CardTitle className="text-2xl text-foreground">{project.name}</CardTitle>
                    <p className="text-muted-foreground">{project.org}</p>
                  </div>
                </div>
                
                <p className="text-muted-foreground max-w-3xl">{project.description}</p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex flex-col space-y-3">
                <Button className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
                  <BookmarkPlus className="mr-2 h-4 w-4" />
                  Track Project
                </Button>
                <Button variant="outline" className="border-border hover:bg-accent/50">
                  <ExternalLink className="mr-2 h-4 w-4" />
                  View on GitHub
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Star className="h-4 w-4 text-warning" />
                  <span className="font-semibold text-foreground">{project.stars}</span>
                </div>
                <p className="text-xs text-muted-foreground">Stars</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <GitFork className="h-4 w-4 text-info" />
                  <span className="font-semibold text-foreground">{project.forks}</span>
                </div>
                <p className="text-xs text-muted-foreground">Forks</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <AlertCircle className="h-4 w-4 text-destructive" />
                  <span className="font-semibold text-foreground">{project.openIssues}</span>
                </div>
                <p className="text-xs text-muted-foreground">Open Issues</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Users className="h-4 w-4 text-success" />
                  <span className="font-semibold text-foreground">{project.contributors}</span>
                </div>
                <p className="text-xs text-muted-foreground">Contributors</p>
              </div>
              
              <div className="text-center">
                <div className="flex items-center justify-center space-x-2 mb-1">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="font-semibold text-foreground">{project.lastCommit}</span>
                </div>
                <p className="text-xs text-muted-foreground">Last Commit</p>
              </div>
              
              <div className="text-center">
                <Badge className={getDifficultyColor(project.difficulty)}>
                  {project.difficulty}
                </Badge>
                <p className="text-xs text-muted-foreground mt-1">Difficulty</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contribution Opportunities */}
          <div className="lg:col-span-2">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Contribution Opportunities</CardTitle>
                <p className="text-muted-foreground">Ways you can contribute to this project</p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {contributionOpportunities.map((opportunity, index) => (
                    <div key={index} className="border border-border rounded-lg p-4 hover:bg-accent/30 transition-colors">
                      <div className="flex justify-between items-start mb-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2">
                            <Badge className={getTypeColor(opportunity.type)} variant="outline">
                              {opportunity.type}
                            </Badge>
                            <Badge className={getDifficultyColor(opportunity.difficulty)}>
                              {opportunity.difficulty}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-foreground">{opportunity.title}</h4>
                        </div>
                        
                        <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                          <MessageCircle className="h-3 w-3" />
                          <span>{opportunity.comments}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-muted-foreground mb-3">{opportunity.description}</p>
                      
                      <div className="flex justify-between items-center">
                        <div className="flex flex-wrap gap-1">
                          {opportunity.labels.map((label, labelIndex) => (
                            <Badge key={labelIndex} variant="outline" className="text-xs border-border">
                              {label}
                            </Badge>
                          ))}
                        </div>
                        
                        <div className="text-xs text-muted-foreground">
                          {opportunity.assignee ? (
                            <span>Assigned to {opportunity.assignee}</span>
                          ) : (
                            <span>Unassigned • {opportunity.created}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Project Info Sidebar */}
          <div className="space-y-6">
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Project Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="font-medium text-foreground mb-1">Language</h4>
                  <p className="text-muted-foreground">{project.language}</p>
                </div>
                
                <Separator className="bg-border" />
                
                <div>
                  <h4 className="font-medium text-foreground mb-1">Category</h4>
                  <p className="text-muted-foreground">{project.category}</p>
                </div>
                
                <Separator className="bg-border" />
                
                <div>
                  <h4 className="font-medium text-foreground mb-1">License</h4>
                  <p className="text-muted-foreground">{project.license}</p>
                </div>
                
                <Separator className="bg-border" />
                
                <div>
                  <h4 className="font-medium text-foreground mb-1">Weekly Downloads</h4>
                  <p className="text-muted-foreground">{project.weeklyDownloads}</p>
                </div>
                
                <Separator className="bg-border" />
                
                <Button variant="outline" className="w-full border-border hover:bg-accent/50" asChild>
                  <a href={project.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Visit Website
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardHeader>
                <CardTitle className="text-foreground">Getting Started</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm text-foreground">Fork the repository</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm text-foreground">Read contribution guidelines</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm text-foreground">Pick an issue to work on</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-success" />
                    <span className="text-sm text-foreground">Create a pull request</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default ProjectDetailPage;