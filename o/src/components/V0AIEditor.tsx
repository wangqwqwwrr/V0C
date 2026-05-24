import React, { useState, useEffect, useRef } from "react";
import { 
  Sparkles, ShieldCheck, Ruler, Sliders, Play, Trash2, 
  Check, RefreshCw, AlertCircle, Info, Lock, Unlock, 
  Download, Upload, Cpu, FileText, ChevronRight, MessageSquare, 
  Terminal, Eye, Layout, Settings, Code, RefreshCcw, HelpCircle, 
  ArrowRight, Copy, Heart, User, Sparkle, Mic, MicOff, Grid
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { CuratedTemplate } from "./TemplateStorefront";

export interface BrandSwatchPreset {
  id: string;
  name: string;
  bg: string;
  text: string;
  accent: string;
  font: string;
}

export const BRAND_SWATCH_PRESETS: BrandSwatchPreset[] = [
  { id: "custom", name: "Synced Current Seed", bg: "", text: "", accent: "", font: "" },
  { id: "hermes", name: "Hermès Atelier", bg: "#FAF8F5", text: "#1F1A15", accent: "#E65A28", font: "font-serif" },
  { id: "margiela", name: "Maison Margiela Archive", bg: "#FFFFFF", text: "#111111", accent: "#888888", font: "font-mono" },
  { id: "celine", name: "Celine Core Symmetries", bg: "#0D0D0C", text: "#F4F3EF", accent: "#C1AD90", font: "font-sans" },
  { id: "aesop", name: "Aesop Apothecary Sanctuary", bg: "#2B312C", text: "#E5E1DA", accent: "#E5B16F", font: "font-serif" },
  { id: "balenciaga", name: "Balenciaga Brutal Tech", bg: "#040404", text: "#FFFFFF", accent: "#E60A14", font: "font-mono" }
];

interface V0AIEditorProps {
  activeTemplate: CuratedTemplate | null;
  allTemplates: CuratedTemplate[];
  onSelectTemplate: (template: CuratedTemplate) => void;
  logAction: (msg: string) => void;
}

export default function V0AIEditor({
  activeTemplate,
  allTemplates,
  onSelectTemplate,
  logAction
}: V0AIEditorProps) {
  // Backstage tabs
  const [activeSubTab, setActiveSubTab] = useState<"workspace" | "config-rules" | "dna-seeds">("workspace");

  // Zoom level state
  const [zoomScale, setZoomScale] = useState<0.75 | 1 | 1.25>(1);

  // Storefront Designer Extension Configs
  const [layoutAlignment, setLayoutAlignment] = useState<"center" | "left" | "split">("center");
  const [showGridLines, setShowGridLines] = useState<boolean>(true);
  const [showGridOverlay12Col, setShowGridOverlay12Col] = useState<boolean>(false);
  const [canvasRatio, setCanvasRatio] = useState<"standard" | "portrait" | "cinematic">("standard");
  const [ctaStyle, setCtaStyle] = useState<"solid" | "outline" | "underline">("solid");
  const [activePresetId, setActivePresetId] = useState<string>("custom");

  // Chat/Aesthetic Copilot state
  const [userPrompt, setUserPrompt] = useState("");
  const [filterEnabled, setFilterEnabled] = useState(true);

  // Speech Recognition dictation state
  const [isListening, setIsListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [speechStatus, setSpeechStatus] = useState<string | null>(null);
  
  const recognitionRef = useRef<any>(null);
  const baseTextRef = useRef("");

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setSpeechSupported(false);
      return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = true;
    rec.interimResults = true;
    rec.lang = "en-US";

    rec.onstart = () => {
      setIsListening(true);
      setSpeechStatus("Listening... Speak now");
      logAction("V0 Dictation: Microphone access granted. Speak to dictate prompt refinement.");
    };

    rec.onresult = (event: any) => {
      let interimTranscript = "";
      let finalTranscript = "";

      for (let i = event.resultIndex; i < event.results.length; ++i) {
        const transcript = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcript;
        } else {
          interimTranscript += transcript;
        }
      }

      const combined = baseTextRef.current + (baseTextRef.current ? " " : "") + finalTranscript + interimTranscript;
      setUserPrompt(combined);
      setSpeechStatus(`Live preview: "${combined}"`);
    };

    rec.onerror = (event: any) => {
      console.error("Speech recognition error:", event.error);
      setIsListening(false);
      if (event.error === "not-allowed") {
        setSpeechStatus("Permission denied. Ensure microphone access is allowed.");
        logAction("V0 Dictation: Permission denied by user browser security rule.");
      } else if (event.error === "no-speech") {
        setSpeechStatus("No speech detected. Speak clearly.");
        logAction("V0 Dictation: No voice speech detected.");
      } else {
        setSpeechStatus(`Error: ${event.error}`);
        logAction(`V0 Dictation Error: ${event.error}`);
      }
    };

    rec.onend = () => {
      setIsListening(false);
      setSpeechStatus(null);
    };

    recognitionRef.current = rec;

    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (_) {}
      }
    };
  }, []);

  const toggleListening = () => {
    if (!speechSupported) {
      alert("Web Speech API is not supported in this browser. Please try Chrome or Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      baseTextRef.current = userPrompt;
      setSpeechStatus("Initializing microphone...");
      try {
        recognitionRef.current?.start();
      } catch (err) {
        console.error("Failed to start speech recognition, retrying:", err);
        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        if (SpeechRecognition) {
          const rec = new SpeechRecognition();
          rec.continuous = true;
          rec.interimResults = true;
          rec.lang = "en-US";
          rec.onstart = () => {
            setIsListening(true);
            setSpeechStatus("Listening... Speak now");
          };
          rec.onresult = (event: any) => {
            let interimTranscript = "";
            let finalTranscript = "";
            for (let i = event.resultIndex; i < event.results.length; ++i) {
              const transcript = event.results[i][0].transcript;
              if (event.results[i].isFinal) {
                finalTranscript += transcript;
              } else {
                interimTranscript += transcript;
              }
            }
            setUserPrompt(baseTextRef.current + (baseTextRef.current ? " " : "") + finalTranscript + interimTranscript);
          };
          rec.onerror = (e: any) => {
            setIsListening(false);
            setSpeechStatus(`Error: ${e.error}`);
          };
          rec.onend = () => {
            setIsListening(false);
            setSpeechStatus(null);
          };
          recognitionRef.current = rec;
          rec.start();
        }
      }
    }
  };
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [compilationStatus, setCompilationStatus] = useState("");
  const [complianceScore, setComplianceScore] = useState(98);
  const [activeCodeMode, setActiveCodeMode] = useState<"ui" | "tsx">("ui");

  // Control Center Rules
  const [minPaddingPx, setMinPaddingPx] = useState<number>(120);
  const [maxColorCount, setMaxColorCount] = useState<number>(3);
  const [maxCtaLimit, setMaxCtaLimit] = useState<number>(1);
  const [buttonCornersMode, setButtonCornersMode] = useState<"none" | "sm" | "md">("none");
  const [suppressGradients, setSuppressGradients] = useState<boolean>(true);

  // Active loaded DNA configurations matching current activeTemplate
  const [activeBrandName, setActiveBrandName] = useState("");
  const [dnaTheme, setDnaTheme] = useState("");
  const [dnaQuote, setDnaQuote] = useState("");
  const [dnaDisplayFont, setDnaDisplayFont] = useState("font-serif");
  const [selectedBgColor, setSelectedBgColor] = useState("#171614");
  const [selectedTextColor, setSelectedTextColor] = useState("#E6E4E0");
  const [selectedAccentColor, setSelectedAccentColor] = useState("#C5B299");

  // Prompt history stream
  const [history, setHistory] = useState<Array<{
    sender: "user" | "v0" | "enhancer";
    text: string;
    enhancedText?: string;
    rulesOverridden?: string[];
  }>>([
    {
      sender: "v0",
      text: "V0 Intelligence Editor initiated. Select a template and write instructions. The active DNA seeds and custom rules in the sidebar will guide, filter, and compile your layout."
    }
  ]);

  // Synchronize when the active template changes
  useEffect(() => {
    if (activeTemplate) {
      setActiveBrandName(activeTemplate.title);
      setDnaTheme(activeTemplate.story.theme);
      setDnaQuote(activeTemplate.story.concept);
      setDnaDisplayFont(activeTemplate.fontDisplay);
      setSelectedBgColor(activeTemplate.bgColor);
      setSelectedTextColor(activeTemplate.textColor);
      setSelectedAccentColor(activeTemplate.accentColor);
      setActivePresetId("custom");
      
      // Determine score based on characteristics
      let score = 95;
      if (activeTemplate.bgColor === "#171614" || activeTemplate.bgColor === "#FAF9F6" || activeTemplate.bgColor === "#0A0A0A") score += 3;
      if (activeTemplate.fontDisplay === "font-serif" || activeTemplate.fontDisplay === "font-mono") score += 2;
      setComplianceScore(Math.min(100, score));

      logAction(`V0 Editor: Synchronized layout DNA workspace with template '${activeTemplate.title}'`);
    } else if (allTemplates.length > 0) {
      onSelectTemplate(allTemplates[0]);
    }
  }, [activeTemplate, allTemplates]);

  // Simulated AI Code generation with couture rule overlay
  const handleExecutePrompt = () => {
    if (!userPrompt.trim()) return;

    const rawInput = userPrompt;
    setUserPrompt("");
    logAction(`V0 Prompt Dispatch: Received instructions: "${rawInput}"`);

    // Add user message to log stream
    setHistory(prev => [...prev, { sender: "user", text: rawInput }]);

    setIsCompiling(true);
    setCompilationProgress(5);
    setCompilationStatus("Hydrating brand parameters through laws engine...");

    // Staggered compile logs
    const stages = [
      { progress: 20, msg: "Inspecting prompts targeting strict rule database..." },
      { progress: 50, msg: "Refactoring button geometry and color depth indexes..." },
      { progress: 80, msg: "Evaluating spacing ratio constraints (min 120px void zone)..." },
      { progress: 100, msg: "Compilation completed successfully!" }
    ];

    stages.forEach((stage, index) => {
      setTimeout(() => {
        setCompilationProgress(stage.progress);
        setCompilationStatus(stage.msg);

        if (stage.progress === 100) {
          setTimeout(() => {
            setIsCompiling(false);

            // Generate the Enhanced Couture prompt
            let enhanced = rawInput;
            const overrides: string[] = [];

            if (filterEnabled) {
              const lower = rawInput.toLowerCase();
              let edits = [];

              // Check CTA limits
              if (lower.includes("many buttons") || lower.includes("more button") || lower.includes("add four ctas") || maxCtaLimit === 1) {
                edits.push("Enforced exactly one single minimalist CTA to preserve absolute visual priority.");
                overrides.push("Restricted excess CTA buttons");
              }

              // Check corners/radius
              if (lower.includes("round") || lower.includes("bubble") || buttonCornersMode === "none") {
                edits.push("Overrode rounded bubble structures. Implemented rigid square borders with sharp 90-degree corners.");
                overrides.push("Forced zero-border-radius constraint");
              }

              // Check colors
              if (lower.includes("colorful") || lower.includes("rainbow") || lower.includes("neon") || maxColorCount <= 3) {
                edits.push(`Restrained active color palette strictly to ${maxColorCount} tones (Background: ${selectedBgColor}, Typography: ${selectedTextColor}, Highlight: ${selectedAccentColor}).`);
                overrides.push("Purged colorful non-brand variables");
              }

              // Spacing air check
              if (lower.includes("dense") || lower.includes("crowded") || minPaddingPx >= 120) {
                edits.push(`Applied spacious breathing negative space. Enforced a minimum padding boundary of ${minPaddingPx}px with empty air.`);
                overrides.push("Inserted 120px negative air buffer");
              }

              // Assemble enhanced string
              enhanced = `[Aesthetic Filter Engaged]: Clean layout matching ${activeBrandName}. ${edits.join(" ")} Refined instructions: Create a clean typography-focused component utilizing a ${dnaDisplayFont} display header, custom tagline, and minimalist pricing indicator.`;
            }

            // Calculate new compliance rating
            const newScore = Math.min(100, Math.max(88, 100 - (overrides.length * 3) + Math.floor(Math.random() * 4)));
            setComplianceScore(newScore);

            // Add v0 feedback response
            setHistory(prev => [
              ...prev,
              {
                sender: "enhancer",
                text: `Couture Agent enhanced: "${rawInput}"`,
                enhancedText: enhanced,
                rulesOverridden: overrides
              },
              {
                sender: "v0",
                text: `Successfully re-compiled section 3 based on your directive! The component code was updated safely under the guidance of active laws. No visual infractions were detected during rendering.`
              }
            ]);

            // Custom interaction logs
            logAction(`V0 Sandbox: Generated code module matching '${activeBrandName}' DNA bounds. Compliance rating: ${newScore}%`);
          }, 400);
        }
      }, (index + 1) * 550);
    });
  };

  const getActiveCodePreview = () => {
    return `import React from 'react';
import { motion } from 'motion/react';

// スタンドアロン V0.DIY STANDALONE STOREFRONT COMPONENT MODULE
// Brand Seed: ${activeBrandName} (${minPaddingPx}px Padding Restriction)
// Active Layout Posture: ${layoutAlignment.toUpperCase()} | Button Frame: ${ctaStyle.toUpperCase()}
// Luxury Compliance Index: ${complianceScore}%

export default function CustAtelierSection() {
  return (
    <div 
      className="w-full flex justify-center h-full select-none"
      style={{ 
        backgroundColor: "${selectedBgColor}", 
        color: "${selectedTextColor}",
        paddingTop: "${minPaddingPx}px",
        paddingBottom: "${minPaddingPx}px" 
      }}
    >
      <div className="w-full max-w-5xl px-8 flex ${layoutAlignment === "center" ? "flex-col items-center text-center space-y-6" : layoutAlignment === "left" ? "flex-col items-start text-left space-y-6" : "flex-col md:flex-row md:items-center md:justify-between text-left gap-8"}">
        
        {/* Editorial Text Block */}
        <div className="space-y-4 ${layoutAlignment === "split" ? "max-w-xl" : "w-full"}">
          {/* Spatial Segment indicator */}
          <span className="font-mono text-[9px] tracking-[0.25em] uppercase opacity-75 block">
            SEC. III • ${activeBrandName.split(" ")[0].toUpperCase()}
          </span>

          {/* Display Typography */}
          <h3 className="${dnaDisplayFont} text-2xl md:text-4xl font-light leading-snug tracking-wider text-inherit uppercase">
            ${activeTemplate?.hero.title || "The Design of Silence"}
          </h3>

          {/* Symmetrical fine layout separator line */}
          ${layoutAlignment !== "split" ? `<hr className="w-10 ${layoutAlignment === "left" ? "mr-auto ml-0" : "mx-auto"} border-t" style={{ borderColor: "${selectedTextColor}33" }} />` : ""}

          {/* Editorial Subtext */}
          <p className="font-sans text-xs font-light leading-relaxed max-w-sm opacity-80">
            ${activeTemplate?.hero.subtext || "Formulated with custom coordinates, fine lines, and clean layouts."}
          </p>
        </div>

        {/* CTA Button Block */}
        <div className="pt-2">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="text-[9.5px] uppercase font-bold tracking-[0.2em] border duration-200 transition cursor-pointer ${ctaStyle === "solid" ? "px-6 py-3" : ctaStyle === "outline" ? "px-6 py-3 bg-transparent" : "px-0 py-1.5 border-b bg-transparent"}"
            style={{ 
              backgroundColor: ctaStyle === "solid" ? "${selectedTextColor}" : "transparent", 
              color: ctaStyle === "solid" ? "${selectedBgColor}" : "${selectedTextColor}",
              borderColor: "${selectedTextColor}",
              borderRadius: "${buttonCornersMode === "none" ? "0px" : buttonCornersMode === "sm" ? "4px" : "8px"}"
            }}
          >
            ${activeTemplate?.hero.primaryCta || "ACQUIRE BRUTALIST OBJECT"}
          </motion.button>
        </div>

      </div>
    </div>
  );
}`;
  };

  const currentDnaDetails = allTemplates.find(t => t.title === activeBrandName);

  return (
    <div className="flex flex-col lg:flex-row border border-neutral-200 rounded-3xl overflow-hidden bg-neutral-50 p-2 gap-4 h-[840px] select-none">
      
      {/* LEFT SIDEBAR: SIMPLE CURATOR CUSTOMIZATION STUDIO */}
      <div className="w-full lg:w-[320px] shrink-0 flex flex-col bg-white border border-neutral-200/60 rounded-2xl select-none min-h-0 overflow-y-auto scrollbar">
        
        {/* Simplified Premium Header */}
        <div className="p-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50/40 shrink-0">
          <div className="flex items-center gap-2">
            <Settings className="w-3.5 h-3.5 text-neutral-800" />
            <span className="text-[10px] font-sans font-extrabold tracking-wider uppercase text-neutral-800">
              Customization Studio
            </span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
        </div>

        {/* Beautiful Consolidated Customization Options */}
        <div className="p-4 flex-grow flex flex-col justify-between space-y-6">
          <div className="space-y-5 text-left">
            
            {/* 1. Layout Template Selection */}
            <div className="space-y-1.5">
              <label className="block text-[10.5px] font-bold text-neutral-800 uppercase tracking-tight">Active Composition Layout</label>
              <select
                value={activeTemplate?.id || ""}
                onChange={(e) => {
                  const found = allTemplates.find(t => t.id === e.target.value);
                  if (found) onSelectTemplate(found);
                }}
                className="w-full mt-1 bg-neutral-50 text-[11px] font-sans text-neutral-800 border border-neutral-200 rounded-xl px-3 py-2 cursor-pointer focus:outline-none focus:border-stone-550 transition-colors"
              >
                {allTemplates.map(t => (
                  <option key={t.id} value={t.id}>{t.title} ({t.category})</option>
                ))}
              </select>
            </div>

            {/* 2. Color Palette Presets */}
            <div className="space-y-2 pt-2 border-t border-neutral-100">
              <span className="text-[10.5px] font-bold text-neutral-800 uppercase tracking-tight block">
                Atelier Color Presets
              </span>
              
              <div className="grid grid-cols-3 gap-1.5">
                {BRAND_SWATCH_PRESETS.map((p) => {
                  const isSelected = activePresetId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setActivePresetId(p.id);
                        if (p.id !== "custom") {
                          setSelectedBgColor(p.bg);
                          setSelectedTextColor(p.text);
                          setSelectedAccentColor(p.accent);
                          setDnaDisplayFont(p.font);
                          logAction(`V0 Workspace Swatch Applied: '${p.name}' [bg: ${p.bg}, text: ${p.text}]`);
                        } else if (activeTemplate) {
                          setSelectedBgColor(activeTemplate.bgColor);
                          setSelectedTextColor(activeTemplate.textColor);
                          setSelectedAccentColor(activeTemplate.accentColor);
                          setDnaDisplayFont(activeTemplate.fontDisplay);
                          logAction(`V0 Workspace Sync: Restored current template coordinates.`);
                        }
                      }}
                      className={`p-2 rounded-xl border text-center transition flex flex-col items-center gap-1.5 cursor-pointer hover:bg-neutral-50 ${
                        isSelected ? "border-stone-900 bg-stone-50/70 shadow-xs ring-2 ring-stone-100" : "border-neutral-200 bg-white"
                      }`}
                    >
                      {p.id === "custom" ? (
                        <div className="w-5 h-5 rounded-full border border-neutral-300 flex items-center justify-center bg-gradient-to-tr from-stone-200 to-amber-100 text-[8px] font-bold">
                          🔄
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border border-neutral-200/50 flex overflow-hidden relative animate-fade-in" style={{ backgroundColor: p.bg }}>
                          <div className="w-1/2 h-full" style={{ backgroundColor: p.text }} />
                          <div className="absolute inset-0 m-auto w-2 h-2 rounded-full" style={{ backgroundColor: p.accent }} />
                        </div>
                      )}
                      <span className="text-[7.5px] font-sans font-extrabold leading-tight line-clamp-1 opacity-90 truncate w-full">
                        {p.name.split(" ")[0]}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Advanced Fine Tuning Colors */}
              <div className="grid grid-cols-2 gap-2 mt-3 pt-1">
                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Background</span>
                  <input 
                    type="color" 
                    value={selectedBgColor}
                    onChange={(e) => {
                      setSelectedBgColor(e.target.value);
                      setActivePresetId("custom");
                      logAction(`V0 Workspace Override: Modified wallpaper background blend to '${e.target.value}'`);
                    }}
                    className="w-full h-8 px-1 py-0.5 bg-neutral-50 border border-neutral-200 rounded-lg cursor-pointer hover:border-stone-400 transition"
                  />
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider">Accent Details</span>
                  <input 
                    type="color" 
                    value={selectedAccentColor}
                    onChange={(e) => {
                      setSelectedAccentColor(e.target.value);
                      setActivePresetId("custom");
                      logAction(`V0 Workspace Override: Modified accent tone hex to '${e.target.value}'`);
                    }}
                    className="w-full h-8 px-1 py-0.5 bg-neutral-50 border border-neutral-200 rounded-lg cursor-pointer hover:border-stone-400 transition"
                  />
                </div>
              </div>
            </div>

            {/* 3. Layout Alignment & Buttons */}
            <div className="space-y-4 pt-3 border-t border-neutral-100">
              
              {/* Alignment Buttons */}
              <div className="space-y-1.5">
                <span className="block text-[10.5px] font-bold text-neutral-800 uppercase tracking-tight">Content Alignment</span>
                <div className="grid grid-cols-3 gap-1">
                  {(["left", "center", "split"] as const).map(align => (
                    <button
                      key={align}
                      type="button"
                      onClick={() => {
                        setLayoutAlignment(align);
                        logAction(`V0 Atelier: Modified storefront alignment style constraint structure to: ${align.toUpperCase()}`);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-sans font-bold uppercase transition select-none cursor-pointer flex flex-col items-center gap-1 border ${
                        layoutAlignment === align 
                          ? "bg-black text-white border-black font-extrabold" 
                          : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:text-neutral-900"
                      }`}
                    >
                      <span className="text-[8px] font-mono font-bold">
                        {align === "left" ? "▤ LEFT" : align === "center" ? "▣ CENTER" : "☷ SPLIT"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Call-to-Action Anchor Style */}
              <div className="space-y-1.5">
                <span className="block text-[10.5px] font-bold text-neutral-800 uppercase tracking-tight">Interactive CTA Style</span>
                <div className="grid grid-cols-3 gap-1">
                  {(["solid", "outline", "underline"] as const).map(style => (
                    <button
                      key={style}
                      type="button"
                      onClick={() => {
                        setCtaStyle(style);
                        logAction(`V0 Atelier: Enforced storefront button frame parameter: ${style.toUpperCase()}`);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-sans font-bold uppercase transition select-none cursor-pointer flex flex-col items-center gap-1 border ${
                        ctaStyle === style 
                          ? "bg-black text-white border-black font-extrabold" 
                          : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:text-neutral-900"
                      }`}
                    >
                      <span className="text-[8px] font-mono">
                        {style === "solid" ? "■ SOLID" : style === "outline" ? "⛶ GHOST" : "̲ LINED"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Corner Roundness (Simplified / moved from complex rules) */}
              <div className="space-y-1.5">
                <span className="block text-[10.5px] font-bold text-neutral-800 uppercase tracking-tight">Button Edge Shape</span>
                <div className="grid grid-cols-3 gap-1">
                  {(["none", "sm", "md"] as const).map(mode => (
                    <button
                      key={mode}
                      onClick={() => {
                        setButtonCornersMode(mode);
                        logAction(`Control Center: Changed button boundary restraint rule layout to ${mode.toUpperCase()}`);
                      }}
                      className={`py-1.5 rounded-lg text-[9px] font-sans font-bold uppercase transition select-none cursor-pointer flex flex-col items-center gap-1 border ${
                        buttonCornersMode === mode 
                          ? "bg-black text-white border-black font-extrabold" 
                          : "bg-neutral-50 text-neutral-500 border-neutral-200 hover:text-neutral-900"
                      }`}
                    >
                      <span className="text-[8px] font-mono">
                        {mode === "none" ? "Flat" : mode === "sm" ? "Beveled" : "Rounded"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* 4. Canvas Dimension ratio & Breathing space */}
            <div className="space-y-3 pt-3 border-t border-neutral-100">
              
              {/* Canvas Breathing space (Airy padding) */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-[10.5px] font-mono font-bold text-neutral-800">
                  <span className="uppercase">Layout Breathing Space</span>
                  <span className="text-[9.5px] bg-neutral-100 px-1.5 py-0.5 rounded text-neutral-600">{minPaddingPx}px</span>
                </div>
                <input 
                  type="range" 
                  min="40" 
                  max="200" 
                  step="10"
                  value={minPaddingPx}
                  onChange={(e) => {
                    setMinPaddingPx(parseInt(e.target.value));
                    logAction(`Control Center: Reset margin constraint rule to ${e.target.value}px`);
                  }}
                  className="w-full accent-black cursor-pointer h-1.5 bg-neutral-100 rounded-lg appearance-none"
                />
              </div>

              {/* Viewport Frame Ratio */}
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-neutral-500 uppercase tracking-wider block">Viewport Canvas Frame</span>
                <select
                  value={canvasRatio}
                  onChange={(e) => {
                    setCanvasRatio(e.target.value as any);
                    logAction(`V0 Atelier Frame ratio set to: ${e.target.value.toUpperCase()}`);
                  }}
                  className="w-full bg-neutral-50 text-[10.5px] font-sans border border-neutral-200 rounded-xl px-2.5 py-2 cursor-pointer focus:outline-none"
                >
                  <option value="standard">STANDARD LAYOUT (4:3)</option>
                  <option value="portrait">MOBILE PORTRAIT (3:4)</option>
                  <option value="cinematic">CINEMATIC SCREEN (16:9)</option>
                </select>
              </div>

            </div>

          </div>

          {/* Symmetrical simple note inside sidebar instead of big pass audits */}
          <div className="pt-4 border-t border-neutral-100 text-left">
            <p className="text-[9.5px] text-neutral-400 font-sans leading-relaxed">
              * Design coordinates are synchronized automatically to uphold the premium visual philosophy.
            </p>
          </div>
        </div>
      </div>

      {/* CORE WORKSPACE: LIVE INTERACTIVE CANVAS & CODE BLOCK PREVIEW */}
      <div className="flex-1 flex flex-col min-w-0 bg-white border border-neutral-200/60 rounded-2xl overflow-hidden p-4 select-none">
        
        {/* Editor Top Navigation: Displays active state & status */}
        <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4 shrink-0">
          <div className="text-left space-y-0.5">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-neutral-850 animate-pulse" />
              <h3 className="text-xs font-sans font-bold uppercase tracking-wider text-neutral-900">
                Atelier Crafting Workspace
              </h3>
            </div>
            <p className="text-[9px] font-mono text-neutral-500">
              Active Composition: <strong className="text-neutral-800">Section III (Featured Hero Concept)</strong>
            </p>
          </div>

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-neutral-50 border border-neutral-150 text-[9px] font-mono text-neutral-600 font-bold uppercase tracking-wider">
            <span className="w-1.5 h-1.5 rounded-full bg-[#9e7a52] animate-pulse" />
            <span>Interactive Space</span>
          </div>
        </div>

        {/* Tab content panel */}
        <div className="flex-1 min-h-0 bg-neutral-100/50 rounded-2xl relative overflow-hidden border border-neutral-200/50">
          
          {/* Active compiling loader overlay block */}
          <AnimatePresence>
            {isCompiling && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-white/95 backdrop-blur-xs flex flex-col items-center justify-center p-6 z-40"
              >
                <div className="w-64 space-y-4 text-center">
                  <div className="relative w-12 h-12 mx-auto">
                    <div className="absolute inset-0 border-3 border-neutral-100 rounded-full" />
                    <div className="absolute inset-0 border-3 border-neutral-900 rounded-full border-t-transparent animate-spin" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="text-xs font-sans font-extrabold uppercase tracking-widest text-neutral-900">Compiling Workspace Section</h4>
                    <span className="text-[10px] font-mono text-neutral-500 block h-4 truncate">{compilationStatus}</span>
                  </div>
                  <div className="h-1 w-full bg-neutral-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-black transition-all duration-300"
                      style={{ width: `${compilationProgress}%` }}
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {activeCodeMode === "ui" ? (
            /* Visual Canvas: Centered component styled with active DNA */
            <div className="absolute inset-0 overflow-y-auto scrollbar flex items-center justify-center p-6 bg-neutral-200/40 relative">
              
              {/* Symmetrical Laser Grid lines overlay when enabled */}
              {showGridLines && (
                <div className="absolute inset-0 pointer-events-none z-10 select-none overflow-hidden duration-300">
                  {/* Subtle Centered axis indicators with zero text overload */}
                  <div className="absolute inset-x-0 top-1/2 border-t border-dashed border-neutral-300/40" />
                  <div className="absolute inset-y-0 left-1/2 border-l border-dashed border-neutral-300/40" />
                </div>
              )}

              {/* Responsive Container Bounding Panel adapting to Portrait/Cinema ratios */}
              <div 
                className={`w-full relative border border-neutral-300 shadow-2xl overflow-hidden self-center transition-all duration-500 ease-out group/viewport bg-white ${
                  canvasRatio === "portrait" 
                    ? "max-w-[340px] aspect-[3/4] rounded-[24px]" 
                    : canvasRatio === "cinematic"
                      ? "max-w-[680px] aspect-[16/9] rounded-[20px]"
                      : "max-w-xl aspect-[4/3] min-h-[400px] rounded-[28px]"
                }`}
                style={{ 
                  backgroundColor: selectedBgColor, 
                  color: selectedTextColor,
                  paddingTop: `${minPaddingPx}px`,
                  paddingBottom: `${minPaddingPx}px`,
                  transform: `scale(${zoomScale})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), background-color 0.4s, color 0.4s, padding 0.4s'
                }}
              >
                {/* Viewport Frame Line */}
                <div className="absolute inset-0 border border-current/10 pointer-events-none group-hover/viewport:border-current/30 transition-colors z-20" />
                
                {/* 12-Column Grid Alignment Overlay */}
                {showGridOverlay12Col && (
                  <div className="absolute inset-0 pointer-events-none z-10 px-8 py-0 select-none overflow-hidden flex h-full gap-4">
                    {Array.from({ length: 12 }).map((_, i) => (
                      <div 
                        key={i} 
                        className="flex-1 h-full border-x border-dashed border-red-450/20 relative" 
                        style={{ backgroundColor: "rgba(239, 68, 68, 0.035)" }}
                      >
                        <span className="absolute top-1 left-1 text-[6px] font-mono text-red-500/40 select-none">
                          C{i + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {/* Visual Corner Crop Marks */}
                {showGridLines && (
                  <>
                    <div className="absolute top-3 left-3 w-3 h-3 border-t border-l border-current/30 pointer-events-none z-20" />
                    <div className="absolute top-3 right-3 w-3 h-3 border-t border-r border-current/30 pointer-events-none z-20" />
                    <div className="absolute bottom-3 left-3 w-3 h-3 border-b border-l border-current/30 pointer-events-none z-20" />
                    <div className="absolute bottom-3 right-3 w-3 h-3 border-b border-r border-current/30 pointer-events-none z-20" />
                  </>
                )}

                {/* Main Shop Component Frame executing our specific alignment */}
                <div className={`h-full flex px-8 ${
                  layoutAlignment === "center" 
                    ? "flex-col items-center justify-center text-center space-y-6" 
                    : layoutAlignment === "left"
                      ? "flex-col items-start justify-center text-left space-y-6"
                      : "flex-col md:flex-row md:items-center md:justify-between text-left gap-8"
                }`}>
                  
                  {/* Left block / Top Block */}
                  <div className={`space-y-4 ${
                    layoutAlignment === "split" ? "md:max-w-[55%] text-left" : ""
                  }`}>
                    {/* Category Label with direct hover indicator */}
                    <div className="relative group/tag inline-block">
                      <span className="font-mono text-[9px] tracking-[0.25em] uppercase opacity-75 block">
                        SEC. III • {activeBrandName.split(" ")[0].toUpperCase()}
                      </span>
                      {showGridLines && (
                        <div className="absolute -inset-1 border border-dashed border-[#9e7a52]/40 rounded opacity-0 group-hover/tag:opacity-100 transition-opacity pointer-events-none whitespace-nowrap bg-neutral-900 text-[6.5px] font-mono text-white px-1 py-0.5 -top-6 left-0 z-30">
                          [marker.category uppercase]
                        </div>
                      )}
                    </div>

                    {/* Highly interactive title with visual design box on hover */}
                    <div className="relative group/title inline-block w-full">
                      <h3 className={`${dnaDisplayFont} text-xl md:text-3.5xl font-light leading-snug tracking-wider text-inherit uppercase group-hover/title:text-neutral-500 duration-200 cursor-text`}>
                        {activeTemplate?.hero.title || "The Design of Silence"}
                      </h3>
                      {showGridLines && (
                        <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/60 rounded-lg opacity-0 group-hover/title:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -top-7 left-2 z-30">
                          [h3.{dnaDisplayFont} tracking-wider]
                        </div>
                      )}
                    </div>

                    {/* Symmetrical fine layout separator line (Not shown in split rows to preserve clean space) */}
                    {layoutAlignment !== "split" && (
                      <hr className={`w-10 border-t ${layoutAlignment === "left" ? "mr-auto ml-0" : "mx-auto"}`} style={{ borderColor: `${selectedTextColor}33` }} />
                    )}

                    {/* Brand Concept message */}
                    <div className="relative group/subtext inline-block w-full">
                      <p className="font-sans text-[11px] md:text-[11.5px] leading-relaxed opacity-80 font-light select-none cursor-text max-w-sm">
                        {activeTemplate?.hero.subtext || "Formulated with custom coordinates, fine lines, and clean layouts."}
                      </p>
                      {showGridLines && (
                        <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/40 rounded-lg opacity-0 group-hover/subtext:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -bottom-7 right-2 z-30">
                          [p.editorial font-light opacity-80%]
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right block / CTA Block */}
                  <div className={`relative group/cta ${
                    layoutAlignment === "split" ? "md:max-w-[40%] text-right self-end md:self-center pt-2 md:pt-0" : "pt-4"
                  }`}>
                    {/* Dynamic styling for CTA buttons: Solid, Outline or Underlined anchor */}
                    <button
                      className={`text-[9.5px] uppercase font-bold tracking-[0.2em] duration-300 transition active:scale-95 cursor-crosshair ${
                        ctaStyle === "solid"
                          ? "px-6 py-3 border"
                          : ctaStyle === "outline"
                            ? "px-6 py-3 border bg-transparent hover:saturate-150"
                            : "px-0 py-1.5 border-b focus:outline-none"
                      }`}
                      style={{ 
                        backgroundColor: ctaStyle === "solid" ? selectedTextColor : "transparent", 
                        color: ctaStyle === "solid" ? selectedBgColor : selectedTextColor,
                        borderColor: selectedTextColor,
                        borderRadius: buttonCornersMode === "none" ? "0px" : buttonCornersMode === "sm" ? "4px" : "8px"
                      }}
                    >
                      {activeTemplate?.hero.primaryCta || "ACQUIRE BRUTALIST OBJECT"}
                    </button>
                    {showGridLines && (
                      <div className="absolute -inset-2 border border-dashed border-[#9e7a52]/60 rounded opacity-0 group-hover/cta:opacity-100 transition-opacity pointer-events-none bg-stone-900 text-white text-[7px] font-mono px-1.5 py-0.5 -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap z-30">
                        [cta.button style: {ctaStyle.toUpperCase()}] radius: {buttonCornersMode}
                      </div>
                    )}
                  </div>

                </div>
              </div>

            </div>
          ) : (
            /* Code Editor preview compiled TSX code block */
            <div className="absolute inset-0 overflow-y-auto scrollbar p-4 bg-neutral-900 text-neutral-300 text-[10.5px] font-mono text-left select-text">
              <div className="flex justify-between items-center bg-neutral-850 px-3.5 py-2.5 rounded-lg border border-neutral-800 text-neutral-400 mb-3 shrink-0 select-none">
                <span>CustAtelierSection.tsx (Premium Template Component)</span>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(getActiveCodePreview());
                    logAction(`V0 Sandbox: Standalone component code copied to clipboard.`);
                    alert("Ready to build! Clipboard initialized with full standalone component code.");
                  }}
                  className="px-2.5 py-1 bg-neutral-800 hover:bg-neutral-750 border border-neutral-700 hover:text-white rounded text-[9.5px] transition cursor-pointer select-none"
                >
                  <Copy className="w-3 h-3 inline mr-1" /> Copy Code
                </button>
              </div>
              <pre className="p-2 whitespace-pre leading-relaxed font-mono">
                {getActiveCodePreview()}
              </pre>
            </div>
          )}
        </div>

        {/* BOTTOM SECTION: CONSOLIDATED ATELIER CREATIVE CONSOLE */}
        <div className="mt-4 pt-4 border-t border-neutral-100 shrink-0 select-none text-left space-y-3.5">
          
          {/* Main Integrated Prompt Card */}
          <div className="border border-neutral-250/80 focus-within:border-neutral-900 rounded-2xl bg-white focus-within:shadow-sm focus-within:ring-2 focus-within:ring-neutral-100/50 transition-all duration-200 overflow-hidden flex flex-col p-1.5 gap-1.5">
            <textarea
              rows={2}
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              placeholder={isListening ? "Listening... speak now to articulate your aesthetic direction" : `Describe your composition changes here (e.g. "Add a second thin outline block" or "Make the text centered and play with serif styles")`}
              className="w-full resize-none bg-transparent px-3 py-2 text-xs focus:outline-none placeholder-neutral-400 select-text text-neutral-850 leading-relaxed font-sans"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleExecutePrompt();
                }
              }}
            />

            {/* Premium Console Footer containing toggle presets & microphones */}
            <div className="bg-neutral-50/75 px-3 py-2 rounded-xl flex items-center justify-between gap-3 border border-neutral-150/40">
              
              <div className="flex items-center gap-2.5">
                {/* Micro Smart AI Enhancer preset */}
                <button
                  type="button"
                  onClick={() => {
                    setFilterEnabled(!filterEnabled);
                    logAction(`Prompt filter toggled: ${!filterEnabled}`);
                  }}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[9.5px] font-bold tracking-wider uppercase transition select-none cursor-pointer ${
                    filterEnabled 
                      ? "bg-stone-900 text-stone-100 border-stone-950 font-black shadow-3xs" 
                      : "bg-white text-neutral-500 border-neutral-200 hover:text-neutral-900"
                  }`}
                  title="Toggle smart filter which matches layout aesthetic standards automatic layout spacing laws"
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  <span>{filterEnabled ? "AI Style Refiner" : "Raw Instruction"}</span>
                </button>

                {/* Speech Dictation Mic */}
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleListening}
                    className={`p-1.5 rounded-lg border transition-all duration-150 cursor-pointer flex items-center justify-center ${
                      isListening
                        ? "bg-red-50 border-red-200 text-red-650 animate-pulse scale-105"
                        : "bg-white border-neutral-200 text-neutral-500 hover:text-black hover:bg-neutral-50"
                    }`}
                    title={isListening ? "Stop voice dictation" : "Dictate with microphone (hands-free)"}
                  >
                    <Mic className="w-3.5 h-3.5" />
                  </button>
                )}

                {speechStatus && (
                  <span className="text-[9px] font-mono text-neutral-500 truncate max-w-[120px] animate-pulse">
                    🎤 {speechStatus}
                  </span>
                )}
              </div>

              {/* Action Apply button */}
              <button
                onClick={handleExecutePrompt}
                disabled={!userPrompt.trim() || isCompiling}
                className="px-4 py-1.5 bg-black hover:bg-neutral-800 disabled:opacity-35 text-white font-sans text-[10px] font-extrabold uppercase tracking-widest rounded-lg transition duration-150 flex items-center gap-1.5 cursor-crosshair shadow-3xs"
              >
                <span>Apply</span>
                <ArrowRight className="w-3 h-3" />
              </button>

            </div>

          </div>

          {/* Unified Auxiliary Layout Controls nicely aligned right below the interaction box */}
          <div className="flex flex-wrap items-center justify-between gap-3 bg-neutral-50/50 p-2.5 border border-neutral-150/80 rounded-2xl">
            
            {/* View Mode selection */}
            <div className="flex items-center gap-1 bg-neutral-200/50 p-0.5 rounded-xl border border-neutral-250/30">
              <button
                type="button"
                onClick={() => setActiveCodeMode("ui")}
                className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition flex items-center gap-1 cursor-pointer select-none ${
                  activeCodeMode === "ui" 
                    ? "bg-white text-neutral-900 shadow-4xs font-black" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <Layout className="w-2.5 h-2.5" />
                <span>Render</span>
              </button>
              
              <button
                type="button"
                onClick={() => setActiveCodeMode("tsx")}
                className={`px-3 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider transition flex items-center gap-1 cursor-pointer select-none ${
                  activeCodeMode === "tsx" 
                    ? "bg-white text-neutral-900 shadow-4xs font-black" 
                    : "text-neutral-500 hover:text-neutral-900"
                }`}
              >
                <Code className="w-2.5 h-2.5" />
                <span>Code</span>
              </button>
            </div>

            {/* Grid overlay toggle & zoom controls nesting */}
            {activeCodeMode === "ui" ? (
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Align helper */}
                <button
                  type="button"
                  onClick={() => {
                    setShowGridOverlay12Col(!showGridOverlay12Col);
                    logAction(`Grid overlay set: ${!showGridOverlay12Col}`);
                  }}
                  className={`px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase transition flex items-center gap-1 select-none cursor-pointer border ${
                    showGridOverlay12Col 
                      ? "bg-stone-900 border-stone-950 text-white font-extrabold shadow-4xs" 
                      : "bg-white border-neutral-200 text-neutral-500 hover:text-black"
                  }`}
                >
                  <Grid className="w-2.5 h-2.5" />
                  <span>12-Col Columns</span>
                </button>

                {/* Direct quick scales */}
                <div className="flex items-center gap-1 bg-neutral-200/50 p-0.5 rounded-xl border border-neutral-250/30">
                  <span className="text-[8px] font-mono text-neutral-450 uppercase tracking-widest px-1.5 font-bold">Zoom:</span>
                  {([0.75, 1.0, 1.25] as const).map((scale) => (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => {
                        setZoomScale(scale);
                        logAction(`Direct scale set: ${scale * 100}%`);
                      }}
                      className={`px-1.5 py-0.5 rounded-md text-[8.5px] font-extrabold uppercase transition select-none cursor-pointer ${
                        zoomScale === scale 
                          ? "bg-white text-neutral-900 shadow-4xs" 
                          : "text-neutral-500 hover:text-neutral-900"
                      }`}
                    >
                      {scale * 100}%
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <span className="text-[9px] font-mono text-neutral-400">Atelier Compiler Engine v1.3</span>
            )}

          </div>

        </div>

      </div>

      {/* RIGHT SIDEBAR: HIGH FIDELITY SYSTEM CHAT & CO-CREATION HISTORIES */}
      <div className="w-full lg:w-[320px] shrink-0 flex flex-col bg-white border border-neutral-200/60 rounded-2xl select-none min-h-0 overflow-y-auto scrollbar">
        
        {/* Right header */}
        <div className="p-4 border-b border-neutral-100 flex items-center justify-between shrink-0 bg-neutral-50/50">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-black" />
            <span className="text-[10px] font-sans font-bold uppercase tracking-wider text-neutral-800">Atelier Co-Creation Guide</span>
          </div>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-900" />
        </div>

        {/* Scrollable history streams */}
        <div className="flex-grow p-4 space-y-3.5 overflow-y-auto scrollbar min-h-0">
          {history.map((msg, index) => (
            <div 
              key={index}
              className={`flex flex-col space-y-1 text-xs text-left ${
                msg.sender === "user" ? "items-end" : "items-start"
              }`}
            >
              <div className="flex items-center gap-1 text-[8px] font-mono text-neutral-400">
                <span>{msg.sender === "user" ? "YOUR REQUEST" : msg.sender === "enhancer" ? "AI STYLING ADJUSTMENTS" : "ASSISTANT"}</span>
              </div>

              {msg.sender === "enhancer" ? (
                /* Specialized display showing prompt enhancement side-by-side */
                <div className="w-full bg-neutral-50 border border-neutral-200 rounded-xl p-3 space-y-2.5">
                  <div className="space-y-1">
                    <span className="text-[7.5px] font-mono font-bold text-neutral-400 block uppercase">Original request:</span>
                    <p className="italic text-neutral-500 font-sans text-[10.5px] leading-normal">
                      "{msg.text.replace(/Couture Agent enhanced: /g, "")}"
                    </p>
                  </div>
                  
                  <div className="border-t border-neutral-200/60 pt-2 space-y-1.5">
                    <span className="text-[7.5px] font-mono font-bold text-stone-700 block uppercase flex items-center gap-1">
                      <Sparkle className="w-2.5 h-2.5 text-stone-500 fill-stone-500 animate-pulse" /> Optimized style request:
                    </span>
                    <p className="text-neutral-800 font-sans text-[11px] leading-relaxed font-semibold">
                      {msg.enhancedText}
                    </p>
                  </div>
                </div>
              ) : (
                /* Simple text messages */
                <div 
                  className={`p-3 rounded-2xl max-w-[90%] leading-relaxed ${
                    msg.sender === "user" 
                      ? "bg-black text-white text-[11.5px]" 
                      : "bg-neutral-50 text-neutral-800 border border-neutral-150 text-[11px]"
                  }`}
                >
                  {msg.text}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Clean empty or helpful system state line at bottom of assistant sidebar */}
        <div className="p-3 bg-neutral-50 border-t border-neutral-100 shrink-0 text-left">
          <p className="text-[8.5px] text-neutral-400 font-sans text-center leading-normal">
            Composition layout rules enforced automatically.
          </p>
        </div>

      </div>

    </div>
  );
}
