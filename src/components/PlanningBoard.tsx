import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Plus, MoreVertical, Calendar, User, Edit, Trash2, Clock, Mic } from "lucide-react";
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface Episode {
  id: string;
  title: string;
  guest?: string;
  date: string;
  status: string;
  priority: "low" | "medium" | "high";
  duration?: string;
  description?: string;
}

interface Column {
  id: string;
  title: string;
  color: string;
  items: Episode[];
}

const PlanningBoard = () => {
  const [columns, setColumns] = useState<Column[]>([
    {
      id: "ideas",
      title: "Ideas",
      color: "border-muted",
      items: [
        { id: "1", title: "AI and the Future of Work", guest: "Dr. Sarah Chen", date: "TBD", status: "ideas", priority: "high" },
        { id: "2", title: "Sustainable Tech Solutions", guest: undefined, date: "TBD", status: "ideas", priority: "medium" },
      ]
    },
    {
      id: "scripting",
      title: "Scripting",
      color: "border-primary",
      items: [
        { id: "3", title: "Remote Team Collaboration", guest: "Marcus Johnson", date: "Oct 28", status: "scripting", priority: "high" },
      ]
    },
    {
      id: "recording",
      title: "Ready to Record",
      color: "border-accent",
      items: [
        { id: "4", title: "Product Design Trends 2025", guest: "Emily Rodriguez", date: "Oct 25", status: "recording", priority: "medium" },
      ]
    },
    {
      id: "editing",
      title: "Editing",
      color: "border-accent-glow",
      items: [
        { id: "5", title: "Building Better APIs", guest: undefined, date: "Oct 22", status: "editing", priority: "low" },
      ]
    },
  ]);

  const [activeId, setActiveId] = useState<string | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingEpisode, setEditingEpisode] = useState<Episode | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string);
  };

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    // Find the active item and its current column
    const activeItem = columns.flatMap(col => col.items).find(item => item.id === activeId);
    if (!activeItem) return;

    const activeColumn = columns.find(col => col.items.some(item => item.id === activeId));
    const overColumn = columns.find(col => col.id === overId) || 
                      columns.find(col => col.items.some(item => item.id === overId));

    if (!activeColumn || !overColumn) return;

    if (activeColumn.id !== overColumn.id) {
      setColumns(prev => {
        const newColumns = [...prev];
        const activeColIndex = newColumns.findIndex(col => col.id === activeColumn.id);
        const overColIndex = newColumns.findIndex(col => col.id === overColumn.id);

        // Remove from active column
        newColumns[activeColIndex] = {
          ...newColumns[activeColIndex],
          items: newColumns[activeColIndex].items.filter(item => item.id !== activeId)
        };

        // Add to over column
        newColumns[overColIndex] = {
          ...newColumns[overColIndex],
          items: [...newColumns[overColIndex].items, { ...activeItem, status: overColumn.id }]
        };

        return newColumns;
      });
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    setActiveId(null);
  };

  const addNewEpisode = (episodeData: Partial<Episode>) => {
    const newEpisode: Episode = {
      id: Date.now().toString(),
      title: episodeData.title || "New Episode",
      guest: episodeData.guest,
      date: episodeData.date || "TBD",
      status: "ideas",
      priority: episodeData.priority || "medium",
      description: episodeData.description,
    };

    setColumns(prev => {
      const newColumns = [...prev];
      const ideasColumn = newColumns.find(col => col.id === "ideas");
      if (ideasColumn) {
        ideasColumn.items.push(newEpisode);
      }
      return newColumns;
    });
  };

  const deleteEpisode = (episodeId: string) => {
    setColumns(prev => {
      return prev.map(col => ({
        ...col,
        items: col.items.filter(item => item.id !== episodeId)
      }));
    });
  };

  // Sortable Episode Item Component
  const SortableEpisodeItem = ({ episode }: { episode: Episode }) => {
    const {
      attributes,
      listeners,
      setNodeRef,
      transform,
      transition,
      isDragging,
    } = useSortable({ id: episode.id });

    const style = {
      transform: CSS.Transform.toString(transform),
      transition,
    };

    return (
      <Card
        ref={setNodeRef}
        style={style}
        className={`p-4 bg-gradient-card backdrop-blur-sm border-l-4 ${
          episode.priority === 'high' ? 'border-destructive' :
          episode.priority === 'medium' ? 'border-accent' :
          'border-muted'
        } hover:shadow-card transition-all duration-300 cursor-grab active:cursor-grabbing ${
          isDragging ? 'opacity-50' : ''
        }`}
        {...attributes}
        {...listeners}
      >
        <div className="flex items-start justify-between mb-3">
          <h4 className="font-medium text-sm leading-tight flex-1">{episode.title}</h4>
          <div className="flex gap-1">
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={(e) => {
                e.stopPropagation();
                setEditingEpisode(episode);
                setIsDialogOpen(true);
              }}
            >
              <Edit className="w-3 h-3" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-6 w-6"
              onClick={(e) => {
                e.stopPropagation();
                deleteEpisode(episode.id);
              }}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mb-2">
          <Badge variant={
            episode.priority === 'high' ? 'destructive' :
            episode.priority === 'medium' ? 'secondary' :
            'outline'
          } className="text-xs">
            {episode.priority}
          </Badge>
          {episode.duration && (
            <Badge variant="outline" className="text-xs">
              <Clock className="w-3 h-3 mr-1" />
              {episode.duration}
            </Badge>
          )}
        </div>
        
        {episode.guest && (
          <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
            <User className="w-3 h-3" />
            <span>{episode.guest}</span>
          </div>
        )}
        
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          <span>{episode.date}</span>
        </div>
      </Card>
    );
  };

  return (
    <section className="py-8 px-4 bg-background">
      <div className="container max-w-7xl">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold mb-2">Planning Board</h2>
            <p className="text-muted-foreground">Organize your episodes from idea to publication</p>
          </div>
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="hero" className="gap-2">
                <Plus className="w-4 h-4" />
                New Episode
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Add New Episode</DialogTitle>
              </DialogHeader>
              <NewEpisodeForm 
                onSubmit={addNewEpisode} 
                onClose={() => setIsDialogOpen(false)}
                initialData={editingEpisode}
              />
            </DialogContent>
          </Dialog>
        </div>

        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDragEnd={handleDragEnd}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {columns.map((column) => (
              <div key={column.id} className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full bg-gradient-primary`} />
                    <h3 className="font-semibold">{column.title}</h3>
                    <span className="text-xs text-muted-foreground">({column.items.length})</span>
                  </div>
                </div>

                <div className="space-y-3 min-h-[200px]">
                  <SortableContext items={column.items.map(item => item.id)} strategy={verticalListSortingStrategy}>
                    {column.items.map((item) => (
                      <SortableEpisodeItem key={item.id} episode={item} />
                    ))}
                  </SortableContext>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full border border-dashed border-border hover:border-primary/50 hover:bg-card/50"
                    onClick={() => {
                      setEditingEpisode(null);
                      setIsDialogOpen(true);
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add Episode
                  </Button>
                </div>
              </div>
            ))}
          </div>

          <DragOverlay>
            {activeId ? (
              <Card className="p-4 bg-gradient-card backdrop-blur-sm border-l-4 border-primary shadow-lg rotate-3">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-medium text-sm leading-tight flex-1">
                    {columns.flatMap(col => col.items).find(item => item.id === activeId)?.title}
                  </h4>
                </div>
              </Card>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>
    </section>
  );
};

// New Episode Form Component
const NewEpisodeForm = ({ 
  onSubmit, 
  onClose, 
  initialData 
}: { 
  onSubmit: (data: Partial<Episode>) => void;
  onClose: () => void;
  initialData?: Episode | null;
}) => {
  const [formData, setFormData] = useState({
    title: initialData?.title || "",
    guest: initialData?.guest || "",
    date: initialData?.date || "",
    priority: initialData?.priority || "medium" as "low" | "medium" | "high",
    description: initialData?.description || "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label htmlFor="title">Episode Title</Label>
        <Input
          id="title"
          value={formData.title}
          onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          placeholder="Enter episode title"
          required
        />
      </div>

      <div>
        <Label htmlFor="guest">Guest (Optional)</Label>
        <Input
          id="guest"
          value={formData.guest}
          onChange={(e) => setFormData(prev => ({ ...prev, guest: e.target.value }))}
          placeholder="Guest name"
        />
      </div>

      <div>
        <Label htmlFor="date">Scheduled Date</Label>
        <Input
          id="date"
          value={formData.date}
          onChange={(e) => setFormData(prev => ({ ...prev, date: e.target.value }))}
          placeholder="Oct 30, 2025"
        />
      </div>

      <div>
        <Label htmlFor="priority">Priority</Label>
        <select
          id="priority"
          value={formData.priority}
          onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as "low" | "medium" | "high" }))}
          className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm"
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div>
        <Label htmlFor="description">Description (Optional)</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="Episode description or notes"
          rows={3}
        />
      </div>

      <div className="flex gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onClose} className="flex-1">
          Cancel
        </Button>
        <Button type="submit" className="flex-1">
          {initialData ? 'Update Episode' : 'Add Episode'}
        </Button>
      </div>
    </form>
  );
};

export default PlanningBoard;
