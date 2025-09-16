'use client'
import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  Star, 
  GitFork, 
  Clock, 
  Search,
  Trash2,
  ExternalLink,
  Plus,
  Filter
} from "lucide-react";
// import { Link } from "react-router-dom";
import Link from "next/link";

const ProjectsPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  
  const trackedProjects = [
    {
      id: "1",
      name: "react/react",
      description: "The library for web and native user interfaces",
      org: "Facebook",
      stars: "220k",
      forks: "45k",
      language: "JavaScript",
      category: "Frontend",
      status: "Active",
      lastContribution: "2 days ago",
      contributionsCount: 5,
      watchingSince: "3 months ago"
    },
    {
      id: "2",
      name: "microsoft/vscode",
      description: "Visual Studio Code - Open source code editor",
      org: "Microsoft", 
      stars: "158k",
      forks: "28k",
      language: "TypeScript",
      category: "Developer Tools",
      status: "Active",
      lastContribution: "1 week ago",
      contributionsCount: 12,
      watchingSince: "6 months ago"
    },
    {
      id: "3",
      name: "vercel/next.js",
      description: "The React Framework for the Web",
      org: "Vercel",
      stars: "118k", 
      forks: "25k",
      language: "TypeScript",
      category: "Frontend",
      status: "Watching",
      lastContribution: "Never",
      contributionsCount: 0,
      watchingSince: "2 weeks ago"
    },
    {
      id: "4",
      name: "tailwindlabs/tailwindcss", 
      description: "A utility-first CSS framework",
      org: "Tailwind Labs",
      stars: "78k",
      forks: "3.9k",
      language: "CSS",
      category: "Frontend", 
      status: "Active",
      lastContribution: "5 days ago",
      contributionsCount: 3,
      watchingSince: "4 months ago"
    }
  ];

  const filteredProjects = trackedProjects.filter(project =>
    project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    project.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active": return "text-success bg-success/10";
      case "Watching": return "text-warning bg-warning/10"; 
      case "Inactive": return "text-muted-foreground bg-muted";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const stats = [
    {
      title: "Total Projects",
      value: trackedProjects.length.toString(),
      subtitle: "Being tracked"
    },
    {
      title: "Active Projects", 
      value: trackedProjects.filter(p => p.status === "Active").length.toString(),
      subtitle: "Contributing to"
    },
    {
      title: "Total Contributions",
      value: trackedProjects.reduce((sum, p) => sum + p.contributionsCount, 0).toString(),
      subtitle: "Across all projects"
    },
    {
      title: "This Month",
      value: "8",
      subtitle: "New contributions"
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-foreground">My Projects</h1>
            <p className="text-muted-foreground">Track and manage your open source contributions</p>
          </div>
          <Button asChild className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
            {/* <Link to="/discovery"> */}
            <Link href="/discovery">
              <Plus className="mr-2 h-4 w-4" />
              Add Project
            </Link>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <Card key={index} className="bg-gradient-card border-border/50 shadow-card">
              <CardContent className="p-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-sm font-medium text-foreground">{stat.title}</div>
                  <div className="text-xs text-muted-foreground">{stat.subtitle}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Search and Filter */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search your projects..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50 border-border focus:border-primary transition-colors"
                />
              </div>
              <Button variant="outline" className="border-border hover:bg-accent/50">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Projects List */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-foreground">
              {filteredProjects.length} projects
            </h2>
          </div>

          {filteredProjects.length === 0 ? (
            <Card className="bg-gradient-card border-border/50 shadow-card">
              <CardContent className="p-12 text-center">
                <div className="space-y-4">
                  <div className="w-16 h-16 mx-auto bg-muted rounded-full flex items-center justify-center">
                    <Star className="h-8 w-8 text-muted-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">No projects found</h3>
                    <p className="text-muted-foreground">Try adjusting your search or add some projects to track.</p>
                  </div>
                  <Button asChild className="bg-gradient-primary border-0">
                    {/* <Link to="/discovery">Discover Projects</Link> */}
                    <Link href="/discovery">Discover Projects</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="bg-gradient-card border-border/50 shadow-card hover:shadow-soft transition-all">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-3">
                          <CardTitle className="text-foreground">
                            {/* <Link 
                              to={`/discovery/${project.id}`}
                              className="hover:text-primary transition-colors"
                            >
                              {project.name}
                            </Link> */}
                            <Link 
                              href={`/discovery/${project.id}`}
                              className="hover:text-primary transition-colors"
                            >
                              {project.name}
                            </Link>
                          </CardTitle>
                          <Badge className={getStatusColor(project.status)}>
                            {project.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">{project.org}</p>
                      </div>
                      
                      <div className="flex space-x-2">
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-destructive">
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">{project.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-warning" />
                        <span className="text-muted-foreground">{project.stars}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <GitFork className="h-4 w-4 text-info" />
                        <span className="text-muted-foreground">{project.forks}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span className="text-muted-foreground">{project.lastContribution}</span>
                      </div>
                      <div className="text-muted-foreground">
                        <span className="font-medium text-foreground">{project.contributionsCount}</span> contributions
                      </div>
                    </div>

                    <div className="flex justify-between items-center">
                      <div className="flex items-center space-x-3">
                        <Badge variant="outline" className="border-border">
                          {project.language}
                        </Badge>
                        <Badge variant="outline" className="border-border">
                          {project.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          Tracking since {project.watchingSince}
                        </span>
                      </div>
                      
                      <Button asChild variant="default" size="sm" className="bg-primary hover:bg-primary-glow transition-colors">
                        {/* <Link to={`/discovery/${project.id}`}>
                          View Details
                        </Link> */}
                        <Link href={`/discovery/${project.id}`}>
                          View Details
                        </Link>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
};

export default ProjectsPage;