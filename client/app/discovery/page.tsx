'use client'
import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Filter, 
  Star, 
  GitFork, 
  Clock, 
  Users,
  ExternalLink,
  BookmarkPlus,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

const DiscoveryPage = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const projects = [
    {
      id: "1",
      name: "react/react",
      description: "The library for web and native user interfaces. A JavaScript library for building user interfaces with a focus on declarative programming.",
      org: "Facebook",
      stars: "220k",
      forks: "45k",
      language: "JavaScript",
      category: "Frontend",
      openIssues: 892,
      lastCommit: "2 hours ago",
      difficulty: "Advanced",
      tags: ["hooks", "virtual-dom", "jsx", "components"]
    },
    {
      id: "2", 
      name: "microsoft/vscode",
      description: "Visual Studio Code - Open source code editor with built-in support for JavaScript, TypeScript and Node.js.",
      org: "Microsoft",
      stars: "158k",
      forks: "28k",
      language: "TypeScript",
      category: "Developer Tools",
      openIssues: 5421,
      lastCommit: "1 hour ago",
      difficulty: "Intermediate",
      tags: ["editor", "ide", "extensions", "debugging"]
    },
    {
      id: "3",
      name: "tensorflow/tensorflow",
      description: "An Open Source Machine Learning Framework for Everyone. TensorFlow is an end-to-end platform for machine learning.",
      org: "Google",
      stars: "182k",
      forks: "88k",
      language: "Python",
      category: "Machine Learning",
      openIssues: 2103,
      lastCommit: "3 hours ago",
      difficulty: "Advanced",
      tags: ["ml", "ai", "neural-networks", "deep-learning"]
    },
    {
      id: "4",
      name: "vercel/next.js",
      description: "The React Framework for the Web. Used by some of the world's largest companies, Next.js enables you to create full-stack applications.",
      org: "Vercel",
      stars: "118k",
      forks: "25k",
      language: "TypeScript",
      category: "Frontend",
      openIssues: 1756,
      lastCommit: "4 hours ago",
      difficulty: "Intermediate",
      tags: ["react", "ssr", "framework", "routing"]
    },
    {
      id: "5",
      name: "nodejs/node",
      description: "Node.js JavaScript runtime built on Chrome's V8 JavaScript engine. Node.js uses an event-driven, non-blocking I/O model.",
      org: "Node.js Foundation",
      stars: "103k",
      forks: "28k",
      language: "C++",
      category: "Backend",
      openIssues: 1642,
      lastCommit: "1 hour ago",
      difficulty: "Advanced",
      tags: ["runtime", "javascript", "v8", "event-driven"]
    },
    {
      id: "6",
      name: "tailwindlabs/tailwindcss",
      description: "A utility-first CSS framework for rapidly building custom user interfaces. Tailwind CSS works by scanning your HTML.",
      org: "Tailwind Labs",
      stars: "78k",
      forks: "3.9k",
      language: "CSS",
      category: "Frontend",
      openIssues: 34,
      lastCommit: "5 hours ago",
      difficulty: "Beginner",
      tags: ["css", "utility-first", "design-system", "responsive"]
    }
  ];

  const languages = ["all", "JavaScript", "TypeScript", "Python", "C++", "CSS", "Go", "Rust"];
  const categories = ["all", "Frontend", "Backend", "Machine Learning", "Developer Tools", "Mobile"];

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesLanguage = selectedLanguage === "all" || project.language === selectedLanguage;
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory;
    
    return matchesSearch && matchesLanguage && matchesCategory;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Beginner": return "text-success bg-success/10";
      case "Intermediate": return "text-warning bg-warning/10";
      case "Advanced": return "text-destructive bg-destructive/10";
      default: return "text-muted-foreground bg-muted";
    }
  };

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Discover Projects</h1>
          <p className="text-muted-foreground">Find open source projects that match your skills and interests</p>
        </div>

        {/* Search and Filters */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search projects, technologies, or organizations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 bg-background/50 border-border focus:border-primary transition-colors"
                />
              </div>
              
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center space-x-2">
                  <Filter className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm text-muted-foreground">Filters:</span>
                </div>
                
                <Select value={selectedLanguage} onValueChange={setSelectedLanguage}>
                  <SelectTrigger className="w-40 bg-background/50 border-border">
                    <SelectValue placeholder="Language" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {languages.map(lang => (
                      <SelectItem key={lang} value={lang} className="text-popover-foreground hover:bg-accent">
                        {lang === "all" ? "All Languages" : lang}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40 bg-background/50 border-border">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-popover border-border">
                    {categories.map(cat => (
                      <SelectItem key={cat} value={cat} className="text-popover-foreground hover:bg-accent">
                        {cat === "all" ? "All Categories" : cat}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold text-foreground">
              {filteredProjects.length} projects found
            </h2>
          </div>

          <div className="grid gap-6">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="bg-gradient-card border-border/50 shadow-card hover:shadow-soft transition-all">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <CardTitle className="text-foreground flex items-center space-x-2">
                        <Star className="h-5 w-5" />
                        <Link 
                          href={`/page/${project.id}`}
                          className="hover:text-primary transition-colors"
                        >
                          {project.name}
                        </Link>
                      </CardTitle>
                      <p className="text-sm text-muted-foreground">{project.org}</p>
                    </div>
                    
                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="border-border hover:bg-accent/50">
                        <BookmarkPlus className="h-4 w-4 mr-1" />
                        Save
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                        <ExternalLink className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-muted-foreground">{project.description}</p>
                  
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>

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
                      <Users className="h-4 w-4 text-success" />
                      <span className="text-muted-foreground">{project.openIssues} issues</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{project.lastCommit}</span>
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
                      <Badge className={getDifficultyColor(project.difficulty)}>
                        {project.difficulty}
                      </Badge>
                    </div>
                    
                    <Button asChild variant="default" size="sm" className="bg-primary hover:bg-primary-glow transition-colors">
                      <Link href={`/page/${project.id}`}>
                        View Details
                      </Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default DiscoveryPage;