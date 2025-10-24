import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, MoreVertical, Calendar, User } from "lucide-react";

const PlanningBoard = () => {
  const columns = [
    {
      id: "ideas",
      title: "Ideas",
      color: "border-muted",
      items: [
        { id: 1, title: "AI and the Future of Work", guest: "Dr. Sarah Chen", date: "TBD" },
        { id: 2, title: "Sustainable Tech Solutions", guest: null, date: "TBD" },
      ]
    },
    {
      id: "scripting",
      title: "Scripting",
      color: "border-primary",
      items: [
        { id: 3, title: "Remote Team Collaboration", guest: "Marcus Johnson", date: "Oct 28" },
      ]
    },
    {
      id: "recording",
      title: "Ready to Record",
      color: "border-accent",
      items: [
        { id: 4, title: "Product Design Trends 2025", guest: "Emily Rodriguez", date: "Oct 25" },
      ]
    },
    {
      id: "editing",
      title: "Editing",
      color: "border-accent-glow",
      items: [
        { id: 5, title: "Building Better APIs", guest: null, date: "Oct 22" },
      ]
    },
  ];

  return (
    <section className="py-16 px-4 bg-background">
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Planning Board</h2>
            <p className="text-muted-foreground">Organize your episodes from idea to publication</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {columns.map((column) => (
            <div key={column.id} className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full bg-gradient-primary`} />
                  <h3 className="font-semibold">{column.title}</h3>
                  <span className="text-xs text-muted-foreground">({column.items.length})</span>
                </div>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3">
                {column.items.map((item) => (
                  <Card 
                    key={item.id}
                    className={`p-4 bg-gradient-card backdrop-blur-sm border-l-4 ${column.color} hover:shadow-card transition-all duration-300 cursor-grab active:cursor-grabbing`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <h4 className="font-medium text-sm leading-tight flex-1">{item.title}</h4>
                      <Button variant="ghost" size="icon" className="h-6 w-6 -mr-2">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    {item.guest && (
                      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                        <User className="w-3 h-3" />
                        <span>{item.guest}</span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      <span>{item.date}</span>
                    </div>
                  </Card>
                ))}
                
                <Button 
                  variant="ghost" 
                  className="w-full border border-dashed border-border hover:border-primary/50 hover:bg-card/50"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Episode
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PlanningBoard;
