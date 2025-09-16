'use client'
import { useState } from "react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Bell, 
  Link2, 
  Shield,
  Github,
  Mail,
  Save,
  Trash2,
  Plus,
  X
} from "lucide-react";

const page = () => {
  const [profile, setProfile] = useState({
    username: "johndoe",
    email: "john.doe@example.com",
    bio: "Full-stack developer passionate about open source and building great user experiences.",
    skills: ["React", "TypeScript", "Node.js", "Python", "Docker"],
    interests: ["Frontend", "Backend", "DevOps", "Machine Learning"]
  });

  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    projectUpdates: true,
    contributionReminders: false,
    weeklyDigest: true,
    securityAlerts: true
  });

  const [newSkill, setNewSkill] = useState("");
  const [newInterest, setNewInterest] = useState("");

  const connectedAccounts = [
    {
      provider: "GitHub",
      username: "johndoe",
      connected: true,
      icon: Github
    },
    {
      provider: "GitLab",
      username: null,
      connected: false,
      icon: Link2
    }
  ];

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleNotificationChange = (setting: string, value: boolean) => {
    setNotifications(prev => ({
      ...prev,
      [setting]: value
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const addInterest = () => {
    if (newInterest.trim() && !profile.interests.includes(newInterest.trim())) {
      setProfile(prev => ({
        ...prev,
        interests: [...prev.interests, newInterest.trim()]
      }));
      setNewInterest("");
    }
  };

  const removeInterest = (interestToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      interests: prev.interests.filter(interest => interest !== interestToRemove)
    }));
  };

  return (
    <AppLayout>
      <div className="max-w-4xl space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">page</h1>
          <p className="text-muted-foreground">Manage your account page and preferences</p>
        </div>

        {/* Profile Section */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <User className="mr-2 h-5 w-5" />
              Profile Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  value={profile.username}
                  onChange={(e) => handleProfileChange("username", e.target.value)}
                  className="bg-background/50 border-border focus:border-primary transition-colors"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={profile.email}
                  onChange={(e) => handleProfileChange("email", e.target.value)}
                  className="bg-background/50 border-border focus:border-primary transition-colors"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="bio">Bio</Label>
              <Textarea
                id="bio"
                value={profile.bio}
                onChange={(e) => handleProfileChange("bio", e.target.value)}
                placeholder="Tell us about yourself..."
                className="bg-background/50 border-border focus:border-primary transition-colors"
                rows={4}
              />
            </div>

            <div className="space-y-4">
              <div>
                <Label>Skills</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.skills.map((skill, index) => (
                    <Badge key={index} variant="secondary" className="flex items-center gap-1">
                      {skill}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-destructive/20"
                        onClick={() => removeSkill(skill)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <Input
                    placeholder="Add a skill..."
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addSkill()}
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                  <Button onClick={addSkill} variant="outline" className="border-border hover:bg-accent/50">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div>
                <Label>Interests</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {profile.interests.map((interest, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1 border-border">
                      {interest}
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-4 w-4 p-0 hover:bg-destructive/20"
                        onClick={() => removeInterest(interest)}
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2 mt-3">
                  <Input
                    placeholder="Add an interest..."
                    value={newInterest}
                    onChange={(e) => setNewInterest(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && addInterest()}
                    className="bg-background/50 border-border focus:border-primary transition-colors"
                  />
                  <Button onClick={addInterest} variant="outline" className="border-border hover:bg-accent/50">
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <Button className="bg-gradient-primary border-0 shadow-glow hover:shadow-glow/70 transition-all">
              <Save className="mr-2 h-4 w-4" />
              Save Profile
            </Button>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <Bell className="mr-2 h-5 w-5" />
              Notification Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {[
              { key: "emailNotifications", label: "Email Notifications", description: "Receive notifications via email" },
              { key: "projectUpdates", label: "Project Updates", description: "Get notified when tracked projects are updated" },
              { key: "contributionReminders", label: "Contribution Reminders", description: "Weekly reminders to contribute to projects" },
              { key: "weeklyDigest", label: "Weekly Digest", description: "Summary of your activity and opportunities" },
              { key: "securityAlerts", label: "Security Alerts", description: "Important security notifications" }
            ].map((setting) => (
              <div key={setting.key} className="flex items-center justify-between">
                <div className="space-y-1">
                  <div className="font-medium text-foreground">{setting.label}</div>
                  <div className="text-sm text-muted-foreground">{setting.description}</div>
                </div>
                <Switch
                  checked={notifications[setting.key as keyof typeof notifications]}
                  onCheckedChange={(checked : any) => handleNotificationChange(setting.key, checked)}
                />
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Connected Accounts */}
        <Card className="bg-gradient-card border-border/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-foreground flex items-center">
              <Link2 className="mr-2 h-5 w-5" />
              Connected Accounts
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {connectedAccounts.map((account, index) => (
              <div key={index} className="flex items-center justify-between p-4 border border-border rounded-lg">
                <div className="flex items-center space-x-3">
                  <account.icon className="h-6 w-6 text-foreground" />
                  <div>
                    <div className="font-medium text-foreground">{account.provider}</div>
                    {account.connected ? (
                      <div className="text-sm text-muted-foreground">Connected as {account.username}</div>
                    ) : (
                      <div className="text-sm text-muted-foreground">Not connected</div>
                    )}
                  </div>
                </div>
                
                {account.connected ? (
                  <Button variant="outline" size="sm" className="border-border hover:bg-destructive/10 hover:text-destructive">
                    Disconnect
                  </Button>
                ) : (
                  <Button variant="outline" size="sm" className="border-border hover:bg-accent/50">
                    Connect
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="bg-gradient-card border-destructive/50 shadow-card">
          <CardHeader>
            <CardTitle className="text-destructive flex items-center">
              <Shield className="mr-2 h-5 w-5" />
              Danger Zone
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-lg">
              <div>
                <div className="font-medium text-foreground">Delete Account</div>
                <div className="text-sm text-muted-foreground">Permanently delete your account and all associated data</div>
              </div>
              <Button variant="outline" className="border-destructive text-destructive hover:bg-destructive/10">
                <Trash2 className="mr-2 h-4 w-4" />
                Delete Account
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default page;