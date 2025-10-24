import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Mic, 
  BookOpenText, 
  Calendar, 
  Users, 
  Sparkles,
  Clock,
  TrendingUp
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      title: "New Episode",
      description: "Start planning a new episode",
      icon: Plus,
      color: "bg-primary/20 text-primary",
      action: () => navigate("/app/planning")
    },
    {
      title: "Record Audio",
      description: "Start recording immediately",
      icon: Mic,
      color: "bg-accent/20 text-accent",
      action: () => navigate("/app/record")
    },
    {
      title: "Generate Script",
      description: "Create AI-powered script",
      icon: Sparkles,
      color: "bg-blue-500/20 text-blue-500",
      action: () => navigate("/app/script")
    },
    {
      title: "Schedule Event",
      description: "Plan recording or publishing",
      icon: Calendar,
      color: "bg-green-500/20 text-green-500",
      action: () => navigate("/app/schedule")
    },
    {
      title: "Add Guest",
      description: "Manage your guest database",
      icon: Users,
      color: "bg-purple-500/20 text-purple-500",
      action: () => navigate("/app/guests")
    },
    {
      title: "View Analytics",
      description: "Check your performance",
      icon: TrendingUp,
      color: "bg-orange-500/20 text-orange-500",
      action: () => navigate("/app/dashboard")
    }
  ];

  const recentActivity = [
    { action: "Recorded Episode 25", time: "2 hours ago", type: "recording" },
    { action: "Generated AI Script", time: "4 hours ago", type: "scripting" },
    { action: "Scheduled Guest Interview", time: "1 day ago", type: "scheduling" },
    { action: "Published Episode 24", time: "2 days ago", type: "publishing" }
  ];

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "recording": return <Mic className="w-4 h-4" />;
      case "scripting": return <BookOpenText className="w-4 h-4" />;
      case "scheduling": return <Calendar className="w-4 h-4" />;
      case "publishing": return <TrendingUp className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "recording": return "text-accent";
      case "scripting": return "text-blue-500";
      case "scheduling": return "text-green-500";
      case "publishing": return "text-orange-500";
      default: return "text-muted-foreground";
    }
  };

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* Quick Actions */}
      <Card className="lg:col-span-2 p-6 bg-gradient-card backdrop-blur-sm border-border">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Quick Actions</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          {actions.map((action, index) => (
            <Button
              key={index}
              variant="ghost"
              className="h-auto p-4 flex flex-col items-start gap-3 hover:bg-secondary/50 transition-colors"
              onClick={action.action}
            >
              <div className="flex items-center gap-3 w-full">
                <div className={`p-2 rounded-lg ${action.color}`}>
                  <action.icon className="w-5 h-5" />
                </div>
                <div className="text-left flex-1">
                  <h4 className="font-medium">{action.title}</h4>
                  <p className="text-sm text-muted-foreground">{action.description}</p>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </Card>

      {/* Recent Activity */}
      <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-semibold">Recent Activity</h3>
        </div>
        
        <div className="space-y-4">
          {recentActivity.map((activity, index) => (
            <div key={index} className="flex items-start gap-3">
              <div className={`p-2 rounded-lg bg-secondary/50 ${getActivityColor(activity.type)}`}>
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">{activity.action}</p>
                <p className="text-xs text-muted-foreground">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-border">
          <Button variant="outline" size="sm" className="w-full">
            View All Activity
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default QuickActions;
