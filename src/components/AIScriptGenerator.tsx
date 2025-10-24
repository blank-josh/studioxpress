import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Sparkles, Copy, Download, RefreshCw } from "lucide-react";
import waveformBg from "@/assets/waveform-bg.jpg";

const AIScriptGenerator = () => {
  const sampleScript = `[INTRO MUSIC FADES IN]

Host: Welcome back to Tech Futures, the podcast where we explore the innovations shaping tomorrow. I'm your host, and today we're diving deep into artificial intelligence and its impact on creative work.

[MUSIC FADES OUT]

Host: You know, when I first started this podcast, I never imagined that AI would become such a game-changer in content creation. But here we are in 2025, and the landscape has completely transformed.

Let's talk about what this means for creators like you and me...`;

  return (
    <section className="py-16 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <img src={waveformBg} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container max-w-7xl relative z-10">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-4">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-sm font-medium">AI-Powered</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">Script Generator</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Generate professional podcast scripts in seconds with AI assistance
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border space-y-6">
            <div>
              <h3 className="font-semibold mb-4">Episode Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Topic</label>
                  <Textarea 
                    placeholder="What's your episode about?" 
                    className="min-h-[100px] bg-secondary border-border"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Length</label>
                    <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                      <option>15 minutes</option>
                      <option>30 minutes</option>
                      <option>45 minutes</option>
                      <option>60 minutes</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="text-sm font-medium mb-2 block">Style</label>
                    <select className="w-full h-10 px-3 rounded-md bg-secondary border border-border text-sm">
                      <option>Conversational</option>
                      <option>Educational</option>
                      <option>Interview</option>
                      <option>Storytelling</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Target Audience</label>
                  <div className="flex flex-wrap gap-2">
                    {["Tech Enthusiasts", "Beginners", "Professionals", "General"].map((tag) => (
                      <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-primary/20">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Button variant="hero" className="w-full gap-2" size="lg">
              <Sparkles className="w-5 h-5" />
              Generate Script
            </Button>
          </Card>

          {/* Output Panel */}
          <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Generated Script</h3>
              <div className="flex gap-2">
                <Button variant="ghost" size="icon">
                  <RefreshCw className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Copy className="w-4 h-4" />
                </Button>
                <Button variant="ghost" size="icon">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border min-h-[400px] max-h-[500px] overflow-y-auto">
                <pre className="text-sm whitespace-pre-wrap font-mono text-muted-foreground leading-relaxed">
                  {sampleScript}
                </pre>
              </div>

              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-secondary/80 to-transparent pointer-events-none rounded-b-lg" />
            </div>

            <div className="mt-4 flex gap-2">
              <Button variant="outline" className="flex-1">Edit</Button>
              <Button variant="accent" className="flex-1">Use This Script</Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AIScriptGenerator;
