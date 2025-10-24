import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Copy, Download, RefreshCw, Loader2, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import waveformBg from "@/assets/waveform-bg.jpg";

interface ScriptRequest {
  topic: string;
  length: string;
  style: string;
  audience: string[];
  guest?: string;
  tone?: string;
}

interface GeneratedScript {
  content: string;
  title: string;
  duration: string;
  segments: string[];
}

const AIScriptGenerator = () => {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedScript, setGeneratedScript] = useState<GeneratedScript | null>(null);
  const [scriptHistory, setScriptHistory] = useState<GeneratedScript[]>([]);
  const [currentScriptIndex, setCurrentScriptIndex] = useState(0);

  const [formData, setFormData] = useState<ScriptRequest>({
    topic: "",
    length: "30",
    style: "conversational",
    audience: [],
    guest: "",
    tone: "professional"
  });

  const audienceOptions = ["Tech Enthusiasts", "Beginners", "Professionals", "General", "Students", "Entrepreneurs"];
  const styleOptions = [
    { value: "conversational", label: "Conversational" },
    { value: "educational", label: "Educational" },
    { value: "interview", label: "Interview" },
    { value: "storytelling", label: "Storytelling" },
    { value: "news", label: "News/Report" },
    { value: "comedy", label: "Comedy" }
  ];
  const toneOptions = [
    { value: "professional", label: "Professional" },
    { value: "casual", label: "Casual" },
    { value: "friendly", label: "Friendly" },
    { value: "authoritative", label: "Authoritative" },
    { value: "humorous", label: "Humorous" }
  ];

  const generateScript = async () => {
    if (!formData.topic.trim()) {
      toast({
        title: "Topic Required",
        description: "Please enter a topic for your episode.",
        variant: "destructive"
      });
      return;
    }

    setIsGenerating(true);

    try {
      // Simulate AI API call - replace with actual OpenAI integration
      await new Promise(resolve => setTimeout(resolve, 3000));

      const mockScript: GeneratedScript = {
        content: generateMockScript(formData),
        title: `Episode: ${formData.topic}`,
        duration: `${formData.length} minutes`,
        segments: ["Introduction", "Main Discussion", "Conclusion", "Call to Action"]
      };

      setGeneratedScript(mockScript);
      setScriptHistory(prev => [mockScript, ...prev]);
      setCurrentScriptIndex(0);

      toast({
        title: "Script Generated!",
        description: "Your AI-generated script is ready for review.",
      });
    } catch (error) {
      toast({
        title: "Generation Failed",
        description: "Failed to generate script. Please try again.",
        variant: "destructive"
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const generateMockScript = (data: ScriptRequest) => {
    const intro = `[INTRO MUSIC FADES IN]

Host: Welcome back to our podcast! I'm your host, and today we're diving deep into ${data.topic}. ${data.guest ? `I'm excited to have ${data.guest} joining us today.` : ''}

[MUSIC FADES OUT]

Host: ${data.topic} is a topic that's been on everyone's mind lately, and I think it's crucial that we understand both the opportunities and challenges it presents.

Let me start by sharing some context...`;

    const mainContent = `Now, when we talk about ${data.topic}, there are several key aspects we need to consider:

First, the practical implications. What does this mean for ${data.audience.join(', ').toLowerCase()}? How does it affect our daily lives and work?

Second, the broader impact. We're seeing significant changes in how we approach this topic, and I believe we're only scratching the surface.

${data.guest ? `${data.guest}, I'd love to get your perspective on this. What's your take on the current state of ${data.topic}?` : ''}

The data shows some fascinating trends. We're seeing adoption rates that would have seemed impossible just a few years ago. But with these opportunities come new challenges that we need to address thoughtfully.

What I find most interesting is how this connects to the bigger picture. We're not just talking about ${data.topic} in isolation - this is part of a larger shift that's happening across multiple industries.`;

    const conclusion = `As we wrap up today's discussion, I want to leave you with a few key takeaways:

1. ${data.topic} is evolving rapidly, and staying informed is crucial
2. The practical applications are more accessible than ever
3. There are real opportunities here for those willing to engage thoughtfully

${data.guest ? `Thank you, ${data.guest}, for sharing your insights today.` : ''}

If you found this episode valuable, please consider sharing it with someone who might benefit from this discussion. And don't forget to subscribe for more content like this.

[OUTRO MUSIC FADES IN]

Host: Thanks for listening, and I'll see you in the next episode.

[MUSIC FADES OUT]`;

    return `${intro}\n\n${mainContent}\n\n${conclusion}`;
  };

  const copyToClipboard = () => {
    if (generatedScript) {
      navigator.clipboard.writeText(generatedScript.content);
      toast({
        title: "Copied to Clipboard",
        description: "Script content has been copied to your clipboard.",
      });
    }
  };

  const downloadScript = () => {
    if (generatedScript) {
      const blob = new Blob([generatedScript.content], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${generatedScript.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.txt`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  const regenerateScript = () => {
    generateScript();
  };

  const toggleAudience = (audience: string) => {
    setFormData(prev => ({
      ...prev,
      audience: prev.audience.includes(audience)
        ? prev.audience.filter(a => a !== audience)
        : [...prev.audience, audience]
    }));
  };

  return (
    <section className="py-8 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-10">
        <img src={waveformBg} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container max-w-7xl relative z-10">
        <div className="text-center mb-8">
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
                  <Label htmlFor="topic">Topic</Label>
                  <Textarea
                    id="topic"
                    value={formData.topic}
                    onChange={(e) => setFormData(prev => ({ ...prev, topic: e.target.value }))}
                    placeholder="What's your episode about? Be specific about the main points you want to cover."
                    className="min-h-[100px] bg-secondary border-border"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="length">Length</Label>
                    <Select value={formData.length} onValueChange={(value) => setFormData(prev => ({ ...prev, length: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select length" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="15">15 minutes</SelectItem>
                        <SelectItem value="30">30 minutes</SelectItem>
                        <SelectItem value="45">45 minutes</SelectItem>
                        <SelectItem value="60">60 minutes</SelectItem>
                        <SelectItem value="90">90 minutes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="style">Style</Label>
                    <Select value={formData.style} onValueChange={(value) => setFormData(prev => ({ ...prev, style: value }))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select style" />
                      </SelectTrigger>
                      <SelectContent>
                        {styleOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="tone">Tone</Label>
                  <Select value={formData.tone} onValueChange={(value) => setFormData(prev => ({ ...prev, tone: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select tone" />
                    </SelectTrigger>
                    <SelectContent>
                      {toneOptions.map(option => (
                        <SelectItem key={option.value} value={option.value}>{option.label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="guest">Guest (Optional)</Label>
                  <Input
                    id="guest"
                    value={formData.guest}
                    onChange={(e) => setFormData(prev => ({ ...prev, guest: e.target.value }))}
                    placeholder="Guest name or title"
                  />
                </div>

                <div>
                  <Label>Target Audience</Label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {audienceOptions.map((audience) => (
                      <Badge
                        key={audience}
                        variant={formData.audience.includes(audience) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary/20"
                        onClick={() => toggleAudience(audience)}
                      >
                        {audience}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Button
              variant="hero"
              className="w-full gap-2"
              size="lg"
              onClick={generateScript}
              disabled={isGenerating}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Script
                </>
              )}
            </Button>

            {isGenerating && (
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Generating script...</span>
                  <span>This may take a moment</span>
                </div>
                <Progress value={66} className="h-2" />
              </div>
            )}
          </Card>

          {/* Output Panel */}
          <Card className="p-6 bg-gradient-card backdrop-blur-sm border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Generated Script</h3>
              <div className="flex gap-2">
                {generatedScript && (
                  <>
                    <Button variant="ghost" size="icon" onClick={regenerateScript}>
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={copyToClipboard}>
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={downloadScript}>
                      <Download className="w-4 h-4" />
                    </Button>
                  </>
                )}
              </div>
            </div>

            <div className="relative">
              {generatedScript ? (
                <div className="p-4 rounded-lg bg-secondary/50 border border-border min-h-[400px] max-h-[500px] overflow-y-auto">
                  <div className="mb-4 p-3 bg-primary/10 rounded-lg">
                    <h4 className="font-semibold text-primary">{generatedScript.title}</h4>
                    <p className="text-sm text-muted-foreground">Duration: {generatedScript.duration}</p>
                  </div>
                  <pre className="text-sm whitespace-pre-wrap font-mono text-muted-foreground leading-relaxed">
                    {generatedScript.content}
                  </pre>
                </div>
              ) : (
                <div className="p-8 rounded-lg bg-secondary/30 border border-border min-h-[400px] flex items-center justify-center">
                  <div className="text-center">
                    <Sparkles className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">Your generated script will appear here</p>
                    <p className="text-sm text-muted-foreground mt-2">Fill out the form and click "Generate Script" to get started</p>
                  </div>
                </div>
              )}

              {/* Gradient overlay at bottom */}
              {generatedScript && (
                <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-secondary/80 to-transparent pointer-events-none rounded-b-lg" />
              )}
            </div>

            {generatedScript && (
              <div className="mt-4 flex gap-2">
                <Button variant="outline" className="flex-1">Edit Script</Button>
                <Button variant="accent" className="flex-1">Use This Script</Button>
              </div>
            )}

            {/* Script History */}
            {scriptHistory.length > 1 && (
              <div className="mt-6 pt-4 border-t border-border">
                <h4 className="font-semibold mb-3">Previous Versions</h4>
                <div className="space-y-2">
                  {scriptHistory.slice(1, 4).map((script, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-2 rounded bg-secondary/30 hover:bg-secondary/50 cursor-pointer"
                      onClick={() => {
                        setGeneratedScript(script);
                        setCurrentScriptIndex(index + 1);
                      }}
                    >
                      <div>
                        <p className="text-sm font-medium">{script.title}</p>
                        <p className="text-xs text-muted-foreground">{script.duration}</p>
                      </div>
                      <Button variant="ghost" size="sm">Load</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AIScriptGenerator;
