

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, TrendingUp, BarChart3, Bell, GitBranch, Star, Users } from "lucide-react";
import Link from "next/link";

const Page = () => {
  return (
    <div className="min-h-screen bg-gradient-subtle">
      {/* Header */}
      <header className="border-b border-border bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <GitBranch className="h-4 w-4 text-white" />
            </div>
            <h1 className="text-xl font-bold text-foreground">ContribHub</h1>
          </div>
          <div className="flex space-x-3">
            <Button variant="ghost" asChild>
              <Link href="/auth/login">Log In</Link>
            </Button>
            <Button asChild className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
              <Link href="/auth/signup">Sign Up</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-4 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Track Your Open Source 
              <span className="bg-gradient-primary bg-clip-text text-transparent"> Journey</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Discover meaningful projects, track your contributions, and grow your developer profile with ContribHub.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" asChild className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
              <Link href="/auth/signup">Get Started Free</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/discovery">Explore Projects</Link>
            </Button>
          </div>

          {/* Demo Preview */}
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-3xl"></div>
            <Card className="relative bg-gradient-card border-border/50 shadow-soft">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-3 gap-6 text-left">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center">
                        <BarChart3 className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold">42 Contributions</h3>
                        <p className="text-sm text-muted-foreground">This month</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-success/20 rounded-xl flex items-center justify-center">
                        <Star className="h-6 w-6 text-success" />
                      </div>
                      <div>
                        <h3 className="font-semibold">12 Projects</h3>
                        <p className="text-sm text-muted-foreground">Tracked</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-info/20 rounded-xl flex items-center justify-center">
                        <Users className="h-6 w-6 text-info" />
                      </div>
                      <div>
                        <h3 className="font-semibold">Level 7</h3>
                        <p className="text-sm text-muted-foreground">Contributor</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Features Section */}
        <section className="py-24">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-foreground mb-4">Everything you need to contribute</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Powerful tools to help you find, track, and grow through open source contributions.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Search,
                title: "Discover Projects",
                description: "Find projects that match your skills and interests with advanced filtering."
              },
              {
                icon: TrendingUp,
                title: "Track Progress",
                description: "Monitor your contributions and see your impact over time."
              },
              {
                icon: BarChart3,
                title: "Analytics Dashboard",
                description: "Detailed insights into your contribution patterns and growth."
              },
              {
                icon: Bell,
                title: "Smart Notifications",
                description: "Stay updated on projects you care about and new opportunities."
              }
            ].map((feature, index) => (
              <Card key={index} className="bg-gradient-card border-border/50 shadow-card hover:shadow-soft transition-all duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-3">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="text-foreground">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 text-center">
          <Card className="bg-gradient-card border-border/50 shadow-soft max-w-2xl mx-auto">
            <CardContent className="p-12">
              <h2 className="text-3xl font-bold text-foreground mb-4">
                Ready to start contributing?
              </h2>
              <p className="text-muted-foreground mb-8">
                Join thousands of developers tracking their open source journey.
              </p>
              <Button size="lg" asChild className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
                <Link href="/auth/signup">Create Free Account</Link>
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-6 h-6 rounded bg-gradient-primary flex items-center justify-center">
                  <GitBranch className="h-3 w-3 text-white" />
                </div>
                <h3 className="font-semibold text-foreground">ContribHub</h3>
              </div>
              <p className="text-muted-foreground text-sm">
                Track your open source contributions and grow as a developer.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/discovery" className="hover:text-foreground transition-colors">Discovery</Link></li>
                <li><Link href="/analytics" className="hover:text-foreground transition-colors">Analytics</Link></li>
                <li><Link href="#" className="hover:text-foreground transition-colors">API</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Community</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Bell</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Discord</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Docs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-3">Legal</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-foreground transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 ContribHub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Page;