import { Button } from "@/components/ui/button";
import { Mic, Sparkles, Calendar, Radio } from "lucide-react";
import { useNavigate } from "react-router-dom";
import heroPodcast from "@/assets/hero-podcast.jpg";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-hero" />
      
      {/* Hero image with overlay */}
      <div className="absolute inset-0 opacity-20">
        <img 
          src={heroPodcast} 
          alt="Professional podcast studio setup" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="container relative z-10 px-4 py-32">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI-Powered Podcast Production</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Create{" "}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Amazing Podcasts
            </span>
            <br />
            In Half The Time
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            Plan, script, record, and schedule your podcast episodes with AI assistance. 
            Everything you need in one beautiful platform.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button
              variant="hero"
              size="lg"
              className="gap-2"
              onClick={() => navigate("/app/record")}
            >
              <Mic className="w-5 h-5" />
              Start Creating
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate("/app/script")}>
              Watch Demo
            </Button>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-16">
            {[
              {
                icon: Sparkles,
                title: "AI Scripting",
                description: "Generate professional scripts in seconds"
              },
              {
                icon: Radio,
                title: "Studio Recording",
                description: "Multi-track recording with real-time preview"
              },
              {
                icon: Calendar,
                title: "Smart Scheduling",
                description: "Auto-publish to all platforms on schedule"
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group p-6 rounded-xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-card"
              >
                <feature.icon className="w-8 h-8 mb-4 text-accent group-hover:text-primary transition-colors" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
    </section>
  );
};

export default Hero;
