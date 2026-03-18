"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Shield, 
  MapPin, 
  Briefcase, 
  Heart, 
  Calendar,
  X,
  Check,
  Clock,
  Building2,
  MessageSquare,
  Settings,
  Bell,
  User,
  Sparkles
} from "lucide-react";

// Mock data for matches
const mockMatches = [
  {
    id: 1,
    name: "Ananya",
    age: 27,
    jobTitle: "Product Manager",
    company: "Google",
    city: "Bangalore",
    officeArea: "Koramangala",
    distance: "3 km",
    matchScore: 92,
    careerGoals: ["Leadership Role", "Work-Life Balance"],
    verified: true,
    initials: "AS"
  },
  {
    id: 2,
    name: "Priya",
    age: 28,
    jobTitle: "Senior Software Engineer",
    company: "Microsoft",
    city: "Bangalore",
    officeArea: "Bellandur",
    distance: "5 km",
    matchScore: 88,
    careerGoals: ["Entrepreneurship", "Global Opportunities"],
    verified: true,
    initials: "PK"
  },
  {
    id: 3,
    name: "Sneha",
    age: 26,
    jobTitle: "Investment Analyst",
    company: "Goldman Sachs",
    city: "Bangalore",
    officeArea: "MG Road",
    distance: "7 km",
    matchScore: 85,
    careerGoals: ["Financial Growth", "Leadership Role"],
    verified: true,
    initials: "SR"
  },
];

const pendingRequests = [
  {
    id: 1,
    name: "Meera",
    age: 27,
    jobTitle: "UX Designer",
    company: "Flipkart",
    status: "pending",
    sentAt: "2 hours ago",
    initials: "MR"
  },
];

const acceptedMatches = [
  {
    id: 1,
    name: "Kavya",
    age: 26,
    jobTitle: "Data Scientist",
    company: "Amazon",
    blindDateStatus: "scheduling",
    initials: "KS"
  },
];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("discover");

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <Image src="/logo.png" alt="yourjodi.com" width={36} height={36} className="rounded-full" />
              <span className="font-serif text-xl font-bold text-foreground hidden sm:block">yourjodi.com</span>
            </Link>

            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="relative">
                <Bell className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center ml-2">
                <span className="font-serif font-bold text-primary">R</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-6">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-2xl lg:text-3xl font-serif font-bold text-foreground mb-2">
            Welcome back, Rahul
          </h1>
          <p className="text-muted-foreground">
            You have <span className="text-primary font-medium">3 new matches</span> today
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid grid-cols-3 w-full max-w-md">
            <TabsTrigger value="discover" className="gap-2">
              <Sparkles className="w-4 h-4" />
              <span className="hidden sm:inline">Discover</span>
            </TabsTrigger>
            <TabsTrigger value="pending" className="gap-2">
              <Clock className="w-4 h-4" />
              <span className="hidden sm:inline">Pending</span>
            </TabsTrigger>
            <TabsTrigger value="matches" className="gap-2">
              <Heart className="w-4 h-4" />
              <span className="hidden sm:inline">Matches</span>
            </TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Today's Curated Matches</h2>
              <Badge variant="secondary" className="text-xs">
                Based on proximity & goals
              </Badge>
            </div>

            <div className="grid gap-6">
              {mockMatches.map((match) => (
                <div 
                  key={match.id}
                  className="bg-card rounded-2xl p-6 border border-border hover:border-primary/30 hover:shadow-lg transition-all"
                >
                  <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                    {/* Profile Section */}
                    <div className="flex items-start gap-4 flex-1">
                      <div className="w-16 h-16 lg:w-20 lg:h-20 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <span className="text-2xl lg:text-3xl font-serif font-bold text-primary">{match.initials}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-lg font-semibold text-foreground">
                            {match.name}, {match.age}
                          </h3>
                          {match.verified && (
                            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0 text-xs">
                              <Shield className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                          <Briefcase className="w-4 h-4" />
                          <span>{match.jobTitle} at {match.company}</span>
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            <span>{match.city}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Building2 className="w-4 h-4" />
                            <span>{match.officeArea}</span>
                          </div>
                          <Badge variant="outline" className="text-xs border-accent text-accent">
                            {match.distance} away
                          </Badge>
                        </div>
                      </div>
                    </div>

                    {/* Match Score & Goals */}
                    <div className="lg:w-48 space-y-4">
                      <div className="text-center lg:text-right">
                        <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-2">
                          <span className="text-lg font-bold text-accent">{match.matchScore}%</span>
                        </div>
                        <div className="text-xs text-muted-foreground">Match Score</div>
                      </div>
                    </div>
                  </div>

                  {/* Career Goals */}
                  <div className="mt-4 pt-4 border-t border-border">
                    <div className="text-xs text-muted-foreground mb-2">Career Goals</div>
                    <div className="flex flex-wrap gap-2">
                      {match.careerGoals.map((goal) => (
                        <Badge key={goal} variant="secondary" className="text-xs">
                          {goal}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-6 flex gap-3">
                    <Button 
                      variant="outline" 
                      className="flex-1 border-border hover:bg-destructive/10 hover:text-destructive hover:border-destructive/30"
                    >
                      <X className="w-4 h-4 mr-2" />
                      Pass
                    </Button>
                    <Link href={`/match/${match.id}`} className="flex-1">
                      <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                        <Heart className="w-4 h-4 mr-2" />
                        Express Interest
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Pending Tab */}
          <TabsContent value="pending" className="space-y-6">
            <h2 className="text-lg font-semibold text-foreground">Pending Requests</h2>
            
            {pendingRequests.length > 0 ? (
              <div className="grid gap-4">
                {pendingRequests.map((request) => (
                  <div 
                    key={request.id}
                    className="bg-card rounded-xl p-5 border border-border"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-serif font-bold text-primary">{request.initials}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{request.name}, {request.age}</h3>
                        <p className="text-sm text-muted-foreground">{request.jobTitle} at {request.company}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="text-xs">
                          <Clock className="w-3 h-3 mr-1" />
                          Waiting
                        </Badge>
                        <p className="text-xs text-muted-foreground mt-1">{request.sentAt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-2xl border border-border">
                <Clock className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No pending requests</h3>
                <p className="text-sm text-muted-foreground">Express interest in matches to see them here</p>
              </div>
            )}
          </TabsContent>

          {/* Matches Tab */}
          <TabsContent value="matches" className="space-y-6">
            <h2 className="text-lg font-semibold text-foreground">Your Matches</h2>
            
            {acceptedMatches.length > 0 ? (
              <div className="grid gap-4">
                {acceptedMatches.map((match) => (
                  <div 
                    key={match.id}
                    className="bg-card rounded-xl p-5 border border-primary/20"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-lg font-serif font-bold text-primary">{match.initials}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">{match.name}, {match.age}</h3>
                        <p className="text-sm text-muted-foreground">{match.jobTitle} at {match.company}</p>
                      </div>
                      <Link href={`/blind-date/${match.id}`}>
                        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                          <Calendar className="w-4 h-4" />
                          Set Up Date
                        </Button>
                      </Link>
                    </div>
                    <div className="mt-4 p-3 rounded-lg bg-primary/5 border border-primary/10">
                      <div className="flex items-center gap-2 text-sm">
                        <Heart className="w-4 h-4 text-primary fill-primary" />
                        <span className="text-foreground">Mutual interest! She's waiting for you to confirm a blind date.</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-2xl border border-border">
                <Heart className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold text-foreground mb-2">No matches yet</h3>
                <p className="text-sm text-muted-foreground">Keep expressing interest to find your match</p>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>

      {/* Mobile Bottom Nav */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-4 py-2">
        <div className="flex items-center justify-around">
          <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2">
            <Sparkles className="w-5 h-5" />
            <span className="text-xs">Discover</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2">
            <Heart className="w-5 h-5" />
            <span className="text-xs">Matches</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2">
            <MessageSquare className="w-5 h-5" />
            <span className="text-xs">Messages</span>
          </Button>
          <Button variant="ghost" size="sm" className="flex-col gap-1 h-auto py-2">
            <User className="w-5 h-5" />
            <span className="text-xs">Profile</span>
          </Button>
        </div>
      </nav>
    </div>
  );
}
