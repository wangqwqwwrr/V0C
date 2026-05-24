import React, { useState } from "react";
import TemplateStorefront, { BOUTIQUE_TEMPLATES, CuratedTemplate } from "./components/TemplateStorefront";
import PremiumTemplateEngine from "./components/PremiumTemplateEngine";
import V0AIEditor from "./components/V0AIEditor";
import OSSingularityEngine from "./components/OSSingularityEngine";
import { SingularityBrand } from "./types";
import { 
  Sparkles, Layers, Globe, Shield, Activity, 
  Settings, ChevronDown, CheckCircle, RefreshCw, LogIn 
} from "lucide-react";

export default function App() {
  // Navigation State - Core sections for the V0 Platform
  const [activeSection, setActiveSection] = useState<"storefront" | "dna_admin" | "v0_ai_editor" | "singularity_engine">("storefront");
  
  // Active selected template and unified template registry
  const [activeTemplate, setActiveTemplate] = useState<CuratedTemplate | null>(BOUTIQUE_TEMPLATES[0]);
  const [allTemplates, setAllTemplates] = useState<CuratedTemplate[]>(BOUTIQUE_TEMPLATES);

  // Header simulation states
  const [activeHeaderLink, setActiveHeaderLink] = useState<string>("Templates");

  // Shared action logging system
  const [logs, setLogs] = useState<string[]>([
    "V0 Engine Initialization: Activated White Cosmos style guides.",
    "Bespoke Framework loaded: Compiled 6 high-fidelity brand profiles."
  ]);

  const handleLogAction = (msg: string) => {
    console.log(`[V0 PLATFORM SYSTEM] ${msg}`);
    setLogs(prev => [msg, ...prev.slice(0, 15)]);
  };

  const handleEditInV0 = (template: CuratedTemplate) => {
    setActiveTemplate(template);
    if (!allTemplates.some(t => t.id === template.id)) {
      setAllTemplates(prev => [template, ...prev]);
    }
    setActiveSection("v0_ai_editor");
    handleLogAction(`Navigation: Dispatched template DNA seed '${template.title}' to V0 AI Editor workspace.`);
  };

  const handleInjectSingularityBrand = (brand: SingularityBrand) => {
    const newTemplate: CuratedTemplate = {
      id: `singularity-${Date.now()}`,
      title: brand.brandName,
      brandStyle: brand.designerVibe,
      author: "Singularity Architect",
      avatar: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=150&q=80",
      likes: "188",
      views: "2.4K",
      initial: brand.brandName.substring(0, 2).toUpperCase(),
      category: "品牌官网",
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
      badge: "New",
      hero: {
        title: brand.editorialBlock.title,
        slogan: brand.slogan,
        quote: brand.editorialBlock.body.substring(0, Math.min(brand.editorialBlock.body.length, 120)) + "...",
        subtext: brand.editorialBlock.body,
        primaryCta: "EXPLORE COLLECTION"
      },
      products: brand.products.map((p, idx) => ({
        id: `sing-p-${idx}`,
        refCode: `REF-${brand.brandName.substring(0, 3).replace(/[^\w]/g, "").toUpperCase()}-0${idx + 1}`,
        title: p.name,
        description: p.description,
        price: p.price,
        tag: p.material,
        silhouette: p.silhouette
      })),
      story: {
        concept: brand.slogan,
        theme: brand.designerVibe,
        details: brand.critique,
        trigger: brand.editorialBlock.title,
        heritage: "EST. 2026 • PARIS / SHANGHAI"
      },
      footer: {
        tagline: brand.slogan,
        coordinates: "Paris • 48.8566° N, 2.3522° E",
        copyright: `© 2026 ${brand.brandName.toUpperCase()}`
      },
      bgColor: brand.colors.background,
      textColor: brand.colors.text,
      accentColor: brand.colors.accent,
      fontDisplay: brand.typography.display === "Space Grotesk" ? "font-mono" : brand.typography.display === "Playfair Display" ? "font-serif" : "font-sans-display"
    };

    setAllTemplates(prev => {
      const filtered = prev.filter(t => t.title !== brand.brandName);
      return [newTemplate, ...filtered];
    });
    setActiveTemplate(newTemplate);
    setActiveSection("v0_ai_editor");
    handleLogAction(`Aesthetic Transition: Loaded new Singularity Brand '${brand.brandName}' into the V0 compilation workbench.`);
  };

  return (
    <div className="min-h-screen bg-white text-[#1D1D1F] font-sans flex flex-col relative overflow-x-hidden selection:bg-black selection:text-white">
      
      {/* 1. BRIGHT GORGEOUS v0 NAVIGATION HEADER */}
      <header className="border-b border-neutral-100 bg-white px-8 py-3.5 flex items-center justify-between shrink-0 select-none z-40 sticky top-0 h-[60px]">
        
        {/* v0 logo and dynamic template brand insignia */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center gap-2 cursor-pointer" onClick={() => {
            setActiveSection("storefront");
            setActiveHeaderLink("Templates");
          }}>
            {/* Exactly stylized v0 logo */}
            <svg viewBox="0 0 40 40" className="w-6 h-6 fill-black hover:opacity-90 transition duration-200">
              <path d="M0 0h40v40H0z" />
              <path d="M12 14l6 12 6-12h-3l-3 6-3-6h-3zm13 0c-1.5 0-2.5 1-2.5 2.5v7c0 1.5 1 2.5 2.5 2.5s2.5-1 2.5-2.5v-7c0-1.5-1-2.5-2.5-2.5zm0 2.5c.3 0 .5.2.5.5v7c0 .3-.2.5-.5.5s-.5-.2-.5-.5v-7c0-.3.2-.5.5-.5z" fill="#fff" />
            </svg>
          </div>

          <div className="h-4 w-[1px] bg-neutral-200 shrink-0" />

          <div className="flex items-center gap-2 px-2.5 py-1 rounded-xl bg-neutral-50/80 border border-neutral-100 shadow-3xs hover:bg-neutral-100/40 transition">
            <img 
              src="/src/assets/images/luxury_brand_logo_1779583064929.png" 
              alt="Luxury Brand Seal" 
              referrerPolicy="no-referrer"
              className="w-4 h-4 rounded-md border border-neutral-250 shadow-4xs"
            />
            <span className="text-[10px] uppercase tracking-wider font-mono font-bold text-neutral-700">
              {activeTemplate ? activeTemplate.title.split(" ")[0] : "AESOP"} ATELIER
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#9e7a52] animate-pulse" />
          </div>
        </div>

        {/* Horizontal Navigation Link System - English matching v0 exactly */}
        <nav className="flex items-center gap-5 font-sans text-[13px] font-medium text-neutral-600">
          {[
            { id: "Templates", label: "Templates", hasArrow: true, section: "storefront" },
            { id: "Resources", label: "Resources", hasArrow: true, section: "v0_ai_editor" },
            { id: "Enterprise", label: "Enterprise", hasArrow: false, section: "singularity_engine" },
            { id: "Pricing", label: "Pricing", hasArrow: false, section: "storefront" },
            { id: "iOS", label: "iOS", hasArrow: false, section: "storefront" },
            { id: "Students", label: "Students", hasArrow: false, section: "dna_admin" },
            { id: "FAQ", label: "FAQ", hasArrow: false, section: "storefront" }
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveHeaderLink(item.id);
                if (item.section) {
                  setActiveSection(item.section as any);
                }
                handleLogAction(`Navigation: Switched to ${item.label} workspace view.`);
              }}
              className={`transition-colors duration-200 cursor-pointer flex items-center gap-1 hover:text-black ${
                activeHeaderLink === item.id
                  ? "text-black font-semibold"
                  : "text-neutral-500"
              }`}
            >
              <span>{item.label}</span>
              {item.hasArrow && (
                <svg className="w-2.5 h-2.5 opacity-60 ml-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              )}
            </button>
          ))}
        </nav>

        {/* Authorizations */}
        <div className="flex items-center gap-2 justify-end">
          <button 
            onClick={() => {
              handleLogAction("Auth action: login trigger.");
            }}
            className="px-4 py-1.5 border border-neutral-200 hover:border-neutral-400 rounded-md text-[13px] font-medium text-neutral-800 transition cursor-pointer bg-white"
          >
            登录
          </button>

          <button
            onClick={() => {
              handleLogAction("Auth action: register trigger.");
            }}
            className="px-4 py-1.5 bg-black hover:bg-neutral-800 rounded-md text-[13px] font-medium text-white transition cursor-pointer"
          >
            注册
          </button>
        </div>

      </header>

      {/* 3. MAIN CORE CONTENT AREA */}
      <main className="flex-grow w-full max-w-[1550px] mx-auto flex flex-col z-10 relative">
        {activeSection === "storefront" ? (
          <div className="flex-grow flex flex-col">
            <TemplateStorefront logAction={handleLogAction} onEditInV0={handleEditInV0} />
          </div>
        ) : activeSection === "v0_ai_editor" ? (
          <div className="flex-grow flex flex-col p-6 animate-fade-in">
            <V0AIEditor 
              activeTemplate={activeTemplate} 
              onSelectTemplate={setActiveTemplate}
              allTemplates={allTemplates}
              logAction={handleLogAction}
            />
          </div>
        ) : activeSection === "singularity_engine" ? (
          <div className="flex-grow flex flex-col p-6 animate-fade-in">
            <OSSingularityEngine 
              onInjectProcess={(procName) => handleLogAction(`Aesthetic Synthesis: Calibrating brand identity parameters for '${procName}'`)}
              onInjectBrand={handleInjectSingularityBrand}
              logAction={handleLogAction}
            />
          </div>
        ) : (
          <div className="flex-grow flex flex-col p-6 animate-fade-in">
            {/* Direct access info for Administrators inside the DNA admin workspace */}
            <div className="mb-6 bg-gradient-to-r from-neutral-900 via-neutral-950 to-neutral-900 text-white rounded-xl p-6 shadow-sm border border-neutral-800 space-y-4">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
                <div className="space-y-1 text-left">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 font-medium text-[8px] tracking-widest uppercase font-mono">
                      BESPOKE LAW CONSOLE
                    </span>
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 animate-pulse" />
                  </div>
                  <h2 className="text-lg font-sans font-normal tracking-tight">
                    美学参数标定 & 顶级律法净化
                  </h2>
                  <p className="text-xs text-neutral-400 font-sans font-light">
                    通过自适应微格调与严苛的比例约束，深入提炼世界级品牌的视觉设计因子，净化冗杂交互，赋予现代电商直觉级高定感。
                  </p>
                </div>
                
                <div className="text-right text-[10px] font-mono text-zinc-400">
                  <span className="block">美学引擎状态: <span className="text-neutral-200 font-bold">已就绪</span></span>
                  <span className="block text-[9px] text-zinc-500">已生效律法: 由神圣比例(1:1.618)强约束</span>
                </div>
              </div>

              {/* Action shortcuts explaining system laws */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="bg-black/30 border border-neutral-800 p-4 rounded hover:border-neutral-700 transition">
                  <span className="font-mono text-[9.5px] uppercase text-neutral-400 font-semibold block mb-1">① 品牌灵魂因子析出</span>
                  <p className="text-[11px] leading-relaxed text-neutral-300 font-sans font-light">
                    输入经典品牌线索。美学引擎自动析出展示型字型组合、色彩温湿度、首字间隙追踪与极宽负空间。
                  </p>
                </div>
                
                <div className="bg-black/30 border border-neutral-800 p-4 rounded hover:border-neutral-700 transition">
                  <span className="font-mono text-[9.5px] uppercase text-neutral-400 font-semibold block mb-1">② 黄金审美净化律法则</span>
                  <p className="text-[11px] leading-relaxed text-neutral-300 font-sans font-light">
                    一键洗净嘈杂图层、低级投影、渐变糖果泡泡与失序网格，确保界面留白率恒定高达 60% 以上。
                  </p>
                </div>
                
                <div className="bg-black/30 border border-neutral-800 p-4 rounded hover:border-neutral-700 transition">
                  <span className="font-mono text-[9.5px] uppercase text-neutral-400 font-semibold block mb-1">③ 臻藏律法细节校验</span>
                  <p className="text-[11px] leading-relaxed text-neutral-300 font-sans font-light">
                    输出空间张力指数与克制比例，对交互边缘与微触状态进行实时追踪与修正，确保视觉零噪点。
                  </p>
                </div>
              </div>
            </div>

            {/* Embedded Luxury DNA Compiler Workbench */}
            <PremiumTemplateEngine logAction={handleLogAction} />
          </div>
        )}
      </main>

      {/* 5. HIGH-END BRAND FOOTER */}
      <footer className="border-t border-neutral-100 bg-neutral-50/70 py-12 px-6 text-center text-xs text-neutral-500 font-sans tracking-wide select-none z-10">
        <div className="max-w-xl mx-auto space-y-4">
          <p className="font-semibold text-neutral-800 uppercase tracking-widest text-[10px]">v0.dev WORLD-CLASS TEMPLATE PLATFORM</p>
          <p className="text-[11px] text-neutral-400 font-light leading-relaxed">
            致力于通过高强度的构图自制与材质呼吸感，向全球高净值零售商输出非凡的数字排版风范。极致简约，流畅无界，不显自耀。
          </p>
          <p className="pt-2 text-[10px] font-mono opacity-80">
            © 2026 V0 CORE CLONE • ATELIER CREATIVE WORKINGS
          </p>
        </div>
      </footer>
      
    </div>
  );
}
