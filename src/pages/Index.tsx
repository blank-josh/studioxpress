import Hero from "@/components/Hero";
import Dashboard from "@/components/Dashboard";
import PlanningBoard from "@/components/PlanningBoard";
import AIScriptGenerator from "@/components/AIScriptGenerator";
import RecordingStudio from "@/components/RecordingStudio";
import ScheduleCalendar from "@/components/ScheduleCalendar";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <Dashboard />
      <PlanningBoard />
      <AIScriptGenerator />
      <RecordingStudio />
      <ScheduleCalendar />
    </div>
  );
};

export default Index;
