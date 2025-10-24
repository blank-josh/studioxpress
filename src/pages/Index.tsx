import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import PlanningBoard from "@/components/PlanningBoard";
import AIScriptGenerator from "@/components/AIScriptGenerator";
import RecordingStudio from "@/components/RecordingStudio";
import ScheduleCalendar from "@/components/ScheduleCalendar";
import GuestManagement from "@/components/GuestManagement";
import Settings from "@/components/Settings";
import { 
  LayoutDashboard, 
  Sparkles, 
  BookOpenText, 
  Mic, 
  Calendar, 
  Users, 
  Settings as SettingsIcon,
  ArrowRight
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const Index = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");

  const demoFeatures = [
    {
      id: "overview",
      label: "Overview",
      icon: LayoutDashboard,
      component: <Dashboard />
    },
    {
      id: "planning",
      label: "Planning",
      icon: Sparkles,
      component: <PlanningBoard />
    },
    {
      id: "scripting",
      label: "AI Scripting",
      icon: BookOpenText,
      component: <AIScriptGenerator />
    },
    {
      id: "recording",
      label: "Recording",
      icon: Mic,
      component: <RecordingStudio />
    },
    {
      id: "scheduling",
      label: "Scheduling",
      icon: Calendar,
      component: <ScheduleCalendar />
    },
    {
      id: "guests",
      label: "Guests",
      icon: Users,
      component: <GuestManagement />
    },
    {
      id: "settings",
      label: "Settings",
      icon: SettingsIcon,
      component: <Settings />
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      {/* Header */}
      <header className="border-b border-border/50 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <LayoutDashboard className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Podcast Planner - Demo</span>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant="secondary">Demo Mode</Badge>
              <Button onClick={() => navigate("/")} variant="outline">
                Back to Home
              </Button>
              <Button onClick={() => navigate("/")} className="gap-2">
                Get Started
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Demo Content */}
      <div className="container max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold mb-4">Podcast Planner Demo</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Experience all the features of our podcast production platform
          </p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Badge variant="outline">AI-Powered Scripting</Badge>
            <Badge variant="outline">Multi-Track Recording</Badge>
            <Badge variant="outline">Smart Scheduling</Badge>
            <Badge variant="outline">Guest Management</Badge>
            <Badge variant="outline">Analytics Dashboard</Badge>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            {demoFeatures.map((feature) => (
              <TabsTrigger key={feature.id} value={feature.id} className="gap-2">
                <feature.icon className="w-4 h-4" />
                <span className="hidden sm:inline">{feature.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {demoFeatures.map((feature) => (
            <TabsContent key={feature.id} value={feature.id} className="mt-0">
              <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
                {feature.component}
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Card className="p-8 bg-gradient-card backdrop-blur-sm border-border">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl text-muted-foreground mb-6">
              Create your account and start building amazing podcasts today
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" onClick={() => navigate("/")} className="gap-2">
                <ArrowRight className="w-5 h-5" />
                Create Account
              </Button>
              <Button size="lg" variant="outline" onClick={() => navigate("/")}>
                Learn More
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Index;
