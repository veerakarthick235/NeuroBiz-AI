"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Globe, Sparkles, Loader2, Code, Eye, Download, RefreshCw } from "lucide-react";

export default function WebsiteBuilderPage() {
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedHTML, setGeneratedHTML] = useState("");
  const [websiteTitle, setWebsiteTitle] = useState("");
  const [sections, setSections] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<"preview" | "code">("preview");

  const generateWebsite = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);

    try {
      const res = await fetch("/api/ai/website", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });

      const data = await res.json();

      if (data.success) {
        setGeneratedHTML(data.html);
        setWebsiteTitle(data.title);
        setSections(data.sections || []);
      }
    } catch {
      console.error("Failed to generate website");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadHTML = () => {
    const blob = new Blob([generatedHTML], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${websiteTitle.toLowerCase().replace(/\s+/g, "-")}.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const presetPrompts = [
    { label: "Beauty Salon", prompt: "Create a modern beauty salon website with services, pricing and booking" },
    { label: "Restaurant", prompt: "Create an elegant restaurant website with menu, reservations, and gallery" },
    { label: "Fitness Gym", prompt: "Create a fitness gym website with classes, trainers, and membership plans" },
    { label: "Tech Startup", prompt: "Create a tech startup landing page with features, team, and pricing" },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          <Globe className="w-6 h-6 text-indigo-400" />
          AI Website Builder
        </h1>
        <p className="text-sm text-white/40 mt-1">
          Describe your business and generate a complete website in seconds.
        </p>
      </div>

      {/* Input area */}
      <div className="p-6 rounded-2xl glass border border-white/5">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && generateWebsite()}
              placeholder='Try: "Create a modern beauty salon website"'
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-white/20 focus:outline-none focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500/30 transition-all"
            />
          </div>
          <button
            onClick={generateWebsite}
            disabled={!prompt.trim() || isGenerating}
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:from-indigo-500 hover:to-cyan-500 transition-all whitespace-nowrap"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                Generate Website
              </>
            )}
          </button>
        </div>

        {/* Preset prompts */}
        <div className="mt-4 flex flex-wrap gap-2">
          {presetPrompts.map((preset) => (
            <button
              key={preset.label}
              onClick={() => {
                setPrompt(preset.prompt);
              }}
              className="px-3 py-1.5 text-xs text-white/40 hover:text-white/70 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* Generation progress */}
      {isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-6 rounded-2xl glass border border-indigo-500/20"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center">
              <Loader2 className="w-4 h-4 text-indigo-400 animate-spin" />
            </div>
            <div>
              <p className="text-sm font-medium text-white">Generating your website...</p>
              <p className="text-xs text-white/30">AI is creating HTML, CSS, and content</p>
            </div>
          </div>
          <div className="space-y-2">
            {["Analyzing business type...", "Generating layout structure...", "Creating responsive design...", "Writing content & copy...", "Finalizing & optimizing..."].map((step, i) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.6 }}
                className="flex items-center gap-2 text-xs"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                <span className="text-white/40">{step}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Generated website */}
      {generatedHTML && !isGenerating && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-4"
        >
          {/* Controls */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold text-white">{websiteTitle}</h3>
              {sections.map((section) => (
                <span key={section} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/30">
                  {section}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <div className="flex rounded-lg bg-white/5 p-0.5">
                <button
                  onClick={() => setViewMode("preview")}
                  className={`px-3 py-1.5 text-xs rounded-md transition-all ${
                    viewMode === "preview" ? "bg-white/10 text-white" : "text-white/40"
                  }`}
                >
                  <Eye className="w-3.5 h-3.5 inline mr-1" />
                  Preview
                </button>
                <button
                  onClick={() => setViewMode("code")}
                  className={`px-3 py-1.5 text-xs rounded-md transition-all ${
                    viewMode === "code" ? "bg-white/10 text-white" : "text-white/40"
                  }`}
                >
                  <Code className="w-3.5 h-3.5 inline mr-1" />
                  Code
                </button>
              </div>
              <button
                onClick={() => generateWebsite()}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-white/40 hover:text-white/70 transition-all"
                title="Regenerate"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
              <button
                onClick={downloadHTML}
                className="px-3 py-2 rounded-lg bg-indigo-500/10 hover:bg-indigo-500/15 text-indigo-400 text-xs font-medium flex items-center gap-1.5 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="rounded-2xl glass border border-white/5 overflow-hidden">
            {viewMode === "preview" ? (
              <div className="relative">
                {/* Mock browser bar */}
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5 bg-black/20">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-rose-500/60" />
                    <div className="w-3 h-3 rounded-full bg-amber-500/60" />
                    <div className="w-3 h-3 rounded-full bg-emerald-500/60" />
                  </div>
                  <div className="flex-1 mx-2 px-3 py-1 rounded-lg bg-white/5 text-xs text-white/30 text-center">
                    {websiteTitle.toLowerCase().replace(/\s+/g, "-")}.neurobiz.ai
                  </div>
                </div>
                <iframe
                  srcDoc={generatedHTML}
                  className="w-full h-[600px] bg-white"
                  title="Generated Website Preview"
                  sandbox="allow-scripts"
                />
              </div>
            ) : (
              <div className="p-4 max-h-[600px] overflow-y-auto">
                <pre className="text-xs text-white/60 font-mono leading-relaxed whitespace-pre-wrap">
                  {generatedHTML}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
}
