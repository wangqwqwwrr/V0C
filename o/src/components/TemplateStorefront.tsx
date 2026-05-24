import React, { useState, useMemo } from "react";
import { 
  Search, Sliders, ChevronDown, Bookmark, ExternalLink, 
  ArrowLeft, Monitor, Tablet, Smartphone, Check, Eye, Layout, 
  Sparkles, SlidersHorizontal, Lock, ArrowRight, Save, Mic, 
  CornerDownLeft, RefreshCw, Send, Code, Play, CheckCircle, 
  FileText, Copy, Heart, User, Download, Upload
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export interface BrandGenome {
  stylePreset: "Minimalist" | "Vintage" | "Future-Ism" | "Avant-Garde";
  moodPreset: "Silent" | "Active" | "Luxury";
  behavioral_dna: {
    interactionPatterns: string[];
    animationCurves: string[];
    microInteractions: string[];
    gridRatios: string;
  };
  semantic_dna: {
    archetype: string;
    valueProps: string[];
    inspirationSource: string;
    emotionalExpression: string;
    moodboardSwatches: string[];
  };
}

// Curated White-themed High-End Templates matching the v0 layout style
export interface CuratedTemplate {
  id: string;
  title: string;
  brandStyle: string;
  author: string;
  avatar: string;
  likes: string;
  views: string;
  initial: string;
  category: "品牌官网" | "服装公司" | "百货电器" | "餐馆食品" | "批发系统" | "微商网购" | "其他";
  coverImage: string;
  badge: "Premium" | "Curated" | "Verified" | "New" | "Popular";
  brandGenome?: BrandGenome;
  hero: {
    title: string;
    slogan: string;
    quote: string;
    subtext: string;
    primaryCta: string;
  };
  products: Array<{
    id: string;
    refCode: string;
    title: string;
    description: string;
    price: string;
    tag: string;
    silhouette?: string;
    image?: string;
  }>;
  story: {
    concept: string;
    theme: string;
    details: string;
    trigger: string;
    heritage: string;
  };
  footer: {
    tagline: string;
    coordinates: string;
    copyright: string;
  };
  bgColor: string;
  textColor: string;
  accentColor: string;
  fontDisplay: string;
}

export const BOUTIQUE_TEMPLATES: CuratedTemplate[] = [
  {
    id: "aesop-botanical-lab",
    title: "Aesop 哲学感官实验室 (Aesop Sensual Lab)",
    brandStyle: "高净值文学植物学叙事 (Botanic Literature)",
    author: "Adèle C.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
    likes: "2.8K",
    views: "18K",
    initial: "AE",
    category: "品牌官网",
    coverImage: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Silent",
      behavioral_dna: {
        interactionPatterns: ["Slow botanical fade stagger", "Grid alignment hover indicators"],
        animationCurves: ["cubic-bezier(0.16, 1, 0.3, 1)", "ease-out-smooth"],
        microInteractions: ["Amber glass refraction gloss hover", "Botanical formula balance sliders"],
        gridRatios: "Apothecary Laboratory Compartment System"
      },
      semantic_dna: {
        archetype: "The Botanic Scholar",
        valueProps: ["Amber-glass UV Protection", "Aroma Compound Formulation", "Absolute Raw Sincerity"],
        inspirationSource: "Dried herbal extracts, botanical handbooks, and dark slate slabs.",
        emotionalExpression: "Clean apothecary structure, cold ceramic texture, warm eucalyptus breath",
        moodboardSwatches: ["#FAF9F5", "#EAE6DF", "#7A8275", "#3C3530"]
      }
    },
    hero: {
      title: "Sensory Sensibility",
      slogan: "Botanical Formulation Suites for Skin & Soul",
      quote: "“We formulate certified skin-loving herbal distillations inside signature amber glass to resist seasonal fluctuations.”",
      subtext: "No colorful promotional decals or noisy labels. Only raw certified therapeutic botanic science packaged in apothecary design codes.",
      primaryCta: "EXPLORE SKIN FORMULATOR"
    },
    products: [
      { id: "aes1", refCode: "REF-AES-01", title: "Resurrection Aromatique Hand Balm", description: "Enriched with sweet mandarin rinds, rosemary leaves, and cedar bark oils. Intensely hydrating organic texture.", price: "¥290 CNY", tag: "Most Desired", image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=400&q=80", silhouette: "incense_crucible" },
      { id: "aes2", refCode: "REF-AES-02", title: "Parsley Seed Anti-Oxidant Intense Serum", description: "High-dose vitamin defense barrier featuring white parsley seed extract. Absorbs cleanly under morning moisturizers.", price: "¥680 CNY", tag: "Classic Formula", image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=400&q=80", silhouette: "arch_column" }
    ],
    story: {
      concept: "Monodose Botanical Cleanliness",
      theme: "Classic amber vessels sitting cleanly on raw limestone plinths beneath soft track lighting.",
      details: "Each formulation represents Melbourne's organic design philosophy. We balance scientific rigor with literary-infused botanical beauty.",
      trigger: "Sweet lavender stems, orange zests, cold dark granite damp countertops.",
      heritage: "EST. 1987 • MELBOURNE / SHANGHAI"
    },
    footer: {
      tagline: "Certified apothecary formulations for modern equilibrium.",
      coordinates: "Melbourne, Australia • 37.8136° S, 144.9631° E",
      copyright: "© 2026 AESOP LABS. INTELLECTUAL PROPERTY REVERED."
    },
    bgColor: "#FAF9F5",
    textColor: "#3C3530",
    accentColor: "#7A8275",
    fontDisplay: "font-sans-display"
  },
  {
    id: "aman-haven-resort",
    title: "安缦建筑美学静谧所 (Aman Architectural Sanctuaries)",
    brandStyle: "大面积火山碎石与白墙 (Architectural Solitude)",
    author: "Zoe L.",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    likes: "4.5K",
    views: "24K",
    initial: "AM",
    category: "品牌官网",
    coverImage: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
    badge: "Verified",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Silent",
      behavioral_dna: {
        interactionPatterns: ["Sacred column depth shadow parallax", "Hover solid block focus highlight"],
        animationCurves: ["cubic-bezier(0.25, 1, 0.25, 1)", "spring(2, 50, 15)"],
        microInteractions: ["Limestone chisel impact ripples", "Vaulted geometric column alignment markers"],
        gridRatios: "Aman Monolithic Columns grid"
      },
      semantic_dna: {
        archetype: "The Silent Sage",
        valueProps: ["The Sacred Architecture of Void", "Carved Jura Limestone monolith columns", "Aman Tokyo Kyoto Sanctuary"],
        inspirationSource: "Burial crypts, carved abbey archways, and unpolished cold Romanesque stone.",
        emotionalExpression: "Solemn monolithic silence, structural weight, historical sacred echo",
        moodboardSwatches: ["#171614", "#2E2A27", "#C5B299", "#E6E4E0"]
      }
    },
    hero: {
      title: "The Architecture of Silence",
      slogan: "Sacred Architectural Sanctuaries Off the Grid",
      quote: "“The heavy restraint of carved limestone cloisters. We eliminate digital noise to capture raw stone light and organic presence.”",
      subtext: "Designed with 70% negative void space, unpolished raw sand stones, fluid columns catching shadow drafts.",
      primaryCta: "RESERVE PRIVATE RETREAT"
    },
    products: [
      { id: "am1", refCode: "REF-AMN-01", title: "Benedictine Cast-Iron Incense Crucible", description: "Heavy carbon-forged metal vessel suspended by brutalist steel chains. Perfect gravity, micro-geometry detailing.", price: "¥12,800 CNY", tag: "Inorganic Solid", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=400&q=80", silhouette: "incense_crucible" },
      { id: "am2", refCode: "REF-AMN-02", title: "Limestone Refectory Dining Plinth", description: "Massive solid blocks of damp Jura limestone. Carved over 300 hours with raw unpolished hand-struck chisel boundaries.", price: "¥68,000 CNY", tag: "Monolith Core", image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=400&q=80", silhouette: "refectory_plinth" }
    ],
    story: {
      concept: "Monolithic Sacred Symmetries",
      theme: "Cold basalt stonework, sacred light shafts, and sand-scratched plaster surfaces.",
      details: "No colorful logos, gradients, or promotional taglines. Only the absolute geometry of quiet stone columns and vaulted frames.",
      trigger: "Incense smoke rings, damp cold cellar dust, freshly oil-rubbed dark iron.",
      heritage: "EST. 1988 • KYOTO / PHUKET"
    },
    footer: {
      tagline: "Silent stone spaces reflecting cold quiet geometry.",
      coordinates: "Kyoto, Japan • 35.0116° N, 135.7681° E",
      copyright: "© 2026 AMAN RESORTS. ALL INTELLECTUAL CHARTERS SECURED."
    },
    bgColor: "#171614",
    textColor: "#E6E4E0",
    accentColor: "#C5B299",
    fontDisplay: "font-serif"
  },
  {
    id: "lemaire-cashmere-study",
    title: "Lemaire 慵懒廓形针织空间 (Lemaire Fluid Cashmere Study)",
    brandStyle: "法国巴黎手作工坊高级慵懒 (Parisian Restraint)",
    author: "Elena M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    likes: "3.9K",
    views: "22K",
    initial: "LM",
    category: "服装公司",
    coverImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    brandGenome: {
      stylePreset: "Vintage",
      moodPreset: "Luxury",
      behavioral_dna: {
        interactionPatterns: ["Slow magnetic hover drag", "Plush scrolling offset delay", "Glow-on-scroll vignette shifts"],
        animationCurves: ["cubic-bezier(0.25, 1, 0.5, 1)", "spring(1, 40, 16)"],
        microInteractions: ["Hand-stitch texture fades", "Progressive collection disclosure"],
        gridRatios: "Paris Classical Atelier Triad Grid (1:3:1)"
      },
      semantic_dna: {
        archetype: "The Sovereign Explorer",
        valueProps: ["Generational Atelier Focus", "Saddle-Stitched Linen Grace", "Warm Wax Patinas"],
        inspirationSource: "The Parisian morning limestone walls and aged brass coat hooks.",
        emotionalExpression: "Timeless heritage, slow organic grace, silent luxurious rest",
        moodboardSwatches: ["#FAF9F6", "#F5F3EF", "#E07A5F", "#121212"]
      }
    },
    hero: {
      title: "Sensuous Draped Silhouettes",
      slogan: "Parisian Fluid Tailoring, Sandwashed Silk & Wool",
      quote: "“True luxury is felt in silent shapes, spacious cotton weaves, and generations of absolute artisanal focus.”",
      subtext: "Honoring classical Parisian lines. Structured collar cuts paired with custom hand-draped silhouettes, using heavyweight biological organic linen.",
      primaryCta: "REQUEST ATELIER TRY-ON"
    },
    products: [
      { id: "lm1", refCode: "REF-LEM-01", title: "Double-Faced Cashmere Overcoat", description: "Unstructured loose-cut tailoring, exquisite handmade stitch-free edges. Absolute featherweight warm cashmere drape.", price: "¥24,500 CNY", tag: "Limited Archive", image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80", silhouette: "arch_column" },
      { id: "lm2", refCode: "REF-LEM-02", title: "Sandwashed Twisted Silk Shirt", description: "Heavyweight mulberry silk weaved with soft organic modal threads. Delicate asymmetric twisted button line design.", price: "¥6,200 CNY", tag: "Atelier Curated", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=400&q=80", silhouette: "incense_crucible" }
    ],
    story: {
      concept: "Timeless Parisian Deceleration",
      theme: "Classic beeswax scents, hand-polished horn button accents, and spacious empty margins.",
      details: "Each piece is cut inside historical Paris workshop grids, allowing full fiber relaxation before finalizing seams.",
      trigger: "Warm organic wax, raw cedarwood oils, and premium heavy cardboard packaging.",
      heritage: "EST. 1991 • PARIS, FRANCE"
    },
    footer: {
      tagline: "Generational silence for modern effortless movement.",
      coordinates: "Paris, France • 48.8566° N, 2.3522° E",
      copyright: "© 2026 LEMAIRE ATELIER. ALL RIGHTS RESERVED."
    },
    bgColor: "#FCFCFB",
    textColor: "#111111",
    accentColor: "#E07A5F",
    fontDisplay: "font-serif"
  },
  {
    id: "raw-denim-laboratory",
    title: "Raw Denim 粗野单宁重力实验室 (Denim Heavyweight Physics)",
    brandStyle: "日式原生赤耳老式有梭织机 (Japanese Selvedge Denim)",
    author: "Kenji Y.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    likes: "1.9K",
    views: "12K",
    initial: "RD",
    category: "服装公司",
    coverImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    brandGenome: {
      stylePreset: "Avant-Garde",
      moodPreset: "Active",
      behavioral_dna: {
        interactionPatterns: ["Hover coordinate grids track", "Kinetic friction canvas slide", "Mechanical warp lines stagger"],
        animationCurves: ["cubic-bezier(0.19, 1, 0.22, 1)", "spring(1, 95, 8)"],
        microInteractions: ["Shuttle tension balance counter", "Denim indigo fading spectrum loader"],
        gridRatios: "Okayama Narrow Loom Ratio (2:1)"
      },
      semantic_dna: {
        archetype: "The Tough Pragmatist",
        valueProps: ["15.5oz Indigo Organic Selvedge", "Unwashed Heavyweight Structural Rigid Panels", "Solid Copper Hand-beaten Rivets"],
        inspirationSource: "Vintage industrial weaving looms and raw grease cotton yarns.",
        emotionalExpression: "Tactile, heavy, indigo-dyed, uncompromising rough mechanical rusticity",
        moodboardSwatches: ["#0B1D33", "#E3DED8", "#8B5E3C", "#1C1C1E"]
      }
    },
    hero: {
      title: "Heavy Loom Shuttles",
      slogan: "Premium 15.5oz Indigo Organic Selvedge Denim",
      quote: "“We preserve the beautiful structural roughness of Japanese vintage loom shuttle crafts. No enzyme washing, zero artificial sanding.”",
      subtext: "Stiff unwashed raw denim fabric built for ultimate physical weight. Slowly shapes to your body curves through years of friction and raw living.",
      primaryCta: "ACQUIRE RAW INDIGO CONE"
    },
    products: [
      { id: "rd1", refCode: "REF-RDN-01", title: "Heavy Rigid Selvedge Denim Jacket", description: "Solid 15.5oz unwashed indigo cardboards. Heavy triple-needle stitching, raw leather patches, solid custom brass rivets.", price: "¥3,200 CNY", tag: "Strict Allocation" },
      { id: "rd2", refCode: "REF-RDN-02", title: "Type-1 Slim Straight Deep Indigo Jeans", description: "Narrow selvedge line visible on classic cuff folded cuffs. Organic pure indigo rope dyed over 24 times.", price: "¥1,890 CNY", tag: "Raw Raw Cotton" }
    ],
    story: {
      concept: "Indigo Erosion Aesthetics",
      theme: "Unpolished dark oak woodwork, original cast-iron loom machinery, grease and heavy twine smells.",
      details: "No colorful branding elements. Attention is strictly focused on the raw cotton seed husks and hairy indigo thread weave.",
      trigger: "Raw machinery lubricants, stiff cotton folds, indigo-dyed fingers, raw leather scents.",
      heritage: "EST. 2012 • OKAYAMA, JAPAN"
    },
    footer: {
      tagline: "Industrial cotton armor built for lifetime friction.",
      coordinates: "Kojima, Okayama • 34.4697° N, 133.8119° E",
      copyright: "© 2026 OKAYAMA RAW DENIM CO. ALL RIGHTS DISPOSED."
    },
    bgColor: "#E3DED8",
    textColor: "#0B1D33",
    accentColor: "#8B5E3C",
    fontDisplay: "font-mono"
  },
  {
    id: "teenage-engineering-audio",
    title: "Teenage Engineering 极客铝合金声学 (Teenage Mechanical Audios)",
    brandStyle: "瑞典高精度银色铝合金极客 (Swedish Aluminum Precision)",
    author: "Jordan K.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    likes: "5.2K",
    views: "32K",
    initial: "TE",
    category: "百货电器",
    coverImage: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Active",
      behavioral_dna: {
        interactionPatterns: ["Pixel grid modular toggle", "Mechanical switch coordinate hover", "Mono digital trace"],
        animationCurves: ["cubic-bezier(0, 1, 0.5, 1)", "spring(1, 120, 12)"],
        microInteractions: ["Dial rotary step feedback clicks", "Pixel wave frequency visualizer"],
        gridRatios: "Engineering Modular Grid System"
      },
      semantic_dna: {
        archetype: "The Creative Engineer",
        valueProps: ["Sandblasted Solid Silver Aluminum", "Modular Mechanical Acoustic Integrity", "High-Contrast Swiss Helvetica UI"],
        inspirationSource: "Tactile key mechanics, absolute monochrome LCD arrays, and Swedish labs.",
        emotionalExpression: "Highly technical, structural, zero branding slop, tactile sound focus",
        moodboardSwatches: ["#FFFFFF", "#F5F5F7", "#D1D5DB", "#111111"]
      }
    },
    hero: {
      title: "Pure Mechanical Synthesis",
      slogan: "Sandblasted Silver Aluminum Modular Audio Synthesizers",
      quote: "“Good design is honest. We bundle high-precision hardware systems with classic Swiss layouts to let engineers shape pure soundwaves.”",
      subtext: "CNC custom-carved raw metal housings, mechanical modular toggle dials, and high-contrast pixel graphic console outputs.",
      primaryCta: "INITIALIZE AUDIO BLUEPRINT"
    },
    products: [
      { id: "te1", refCode: "REF-OP-01", title: "OP-1 Field Portable Synthesizer", description: "Stereo fields synthesizer, 24-bit audio depth, custom sandblasted silver aluminum casing, high-readability color screen.", price: "¥14,500 CNY", tag: "Sought After" },
      { id: "te2", refCode: "REF-TX-02", title: "TX-6 Ultra-Compact Multi-Channel Mixer", description: "Pocket-sized 6-channel stereo synthesizer & mixer. High durability sandblasted keys, dynamic USB-C interface compatible.", price: "¥7,900 CNY", tag: "Active Stock" }
    ],
    story: {
      concept: "Swedish High-Density Mechanics",
      theme: "Matte metallic surfaces paired with bright signature orange accents and ultra-thin grid lines.",
      details: "Every single key button is engineered with calibrated mechanical travel depths to provide pleasant musical feedback feedback.",
      trigger: "Sandblasted silver metals, high-speed typewriter keys, white clean laboratories.",
      heritage: "EST. 2007 • STOCKHOLM, SWEDEN"
    },
    footer: {
      tagline: "High density mechanical audio equipment for pure thought.",
      coordinates: "Stockholm, Sweden • 59.3293° N, 18.0686° E",
      copyright: "© 2026 TEANAGE ENGINEERING. RIGHTS RESERVED."
    },
    bgColor: "#FFFFFF",
    textColor: "#111111",
    accentColor: "#EF4444",
    fontDisplay: "font-mono"
  },
  {
    id: "braun-dieter-rams",
    title: "Braun 经典工业设计美学展 (Braun Functionalist Manifesto)",
    brandStyle: "迪特·拉姆斯 实用主义十原则 (Braun functionalist system)",
    author: "Hiroshi T.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
    likes: "1.8K",
    views: "15K",
    initial: "BR",
    category: "百货电器",
    coverImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
    badge: "Verified",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Silent",
      behavioral_dna: {
        interactionPatterns: ["Strict horizontal grid alignment", "Ivory element toggle fade-in", "Absolute metric scale track"],
        animationCurves: ["cubic-bezier(0.16, 1, 0.3, 1)", "ease-out-smooth"],
        microInteractions: ["Analog ticking second sweeps", "Classic slider rotary level shifts"],
        gridRatios: "Dieter Rams 10 Principles Grid"
      },
      semantic_dna: {
        archetype: "The Functionalist Master",
        valueProps: ["Less but Better (Weniger, aber besser)", "Strict ivory white matte plastics", "Helvetica ultra-high readability font grids"],
        inspirationSource: "German functionalist objects and architecture templates.",
        emotionalExpression: "Calm, objective, mathematically pure, highly useful",
        moodboardSwatches: ["#FAF9F6", "#E5E7EB", "#9CA3AF", "#1F2937"]
      }
    },
    hero: {
      title: "Less, but Better",
      slogan: "Braun functionalist Systems by Dieter Rams",
      quote: "“Good design is as little design as possible. Back to purity, back to simplicity.”",
      subtext: "Designed with soft ivory-colored clean layouts, strict horizontal audio vents, minimal analog knobs, and deep functionalist layouts.",
      primaryCta: "BROWSE OBJECT ARCHIVES"
    },
    products: [
      { id: "br1", refCode: "REF-BR-01", title: "Cylindrical Silver Pocket Shaver", description: "Engineered in 1962. Matte satin aluminum head mesh, custom black rotating dial switches, compact objective structure.", price: "¥1,290 CNY", tag: "Design Icon" },
      { id: "br2", refCode: "REF-BR-02", title: "Minimalist Analog Desktop Clock", description: "Classic white face plate paired with a signature quiet sweep yellow second tick arm. High objective contrast.", price: "¥450 CNY", tag: "Everyday Masterpiece" }
    ],
    story: {
      concept: "Intuitive Mechanical Logic",
      theme: "Soft warm ivory plastic cards, dark charcoal toggle keys, flat non-glossy details.",
      details: "No decorative colors, no shadows, no gradients. Only clear coordinates, helping humans communicate with everyday utility tools cleanly.",
      trigger: "Quiet ticking watch wheels, warm gray textured cardboard storage sheets.",
      heritage: "EST. 1921 • FRANKFURT, GERMANY"
    },
    footer: {
      tagline: "Highly compliant functionalist products for modern order.",
      coordinates: "Kronberg, Germany • 50.1793° N, 8.5081° E",
      copyright: "© 2026 BRAUN INSTITUTES. ALL REPRODUCTIONS AUDITED."
    },
    bgColor: "#FAF9F6",
    textColor: "#1F2937",
    accentColor: "#FBBF24",
    fontDisplay: "font-sans-display"
  },
  {
    id: "kappo-zen-sake",
    title: "侘寂割烹禅意酒肆 (Wabi-Sabi Kappo & Craft Sake)",
    brandStyle: "东方风土料理手造粗陶 (Zen wind & earth culinary)",
    author: "Kenji Y.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    likes: "2.4K",
    views: "14K",
    initial: "WS",
    category: "餐馆食品",
    coverImage: "https://images.unsplash.com/photo-1511018556340-d16986a1c194?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    brandGenome: {
      stylePreset: "Vintage",
      moodPreset: "Silent",
      behavioral_dna: {
        interactionPatterns: ["Damp river stone scroll parallax", "Glow transition organic disclosure", "Slow incense drift"],
        animationCurves: ["cubic-bezier(0.1, 0.9, 0.2, 1)", "ease-in-out"],
        microInteractions: ["Unglazed clay tactile click effect", "Sake thermal fermentation gauge"],
        gridRatios: "Tatami Dual Grid Structure"
      },
      semantic_dna: {
        archetype: "The Cooking Quiet Monk",
        valueProps: ["Charcoal cookeries on clay pots", "Seasonal Shinto Earth Rites", "Acoustics of Solitary Drips"],
        inspirationSource: "Unpolished tea bowls, dark coal lines, and damp moss woods.",
        emotionalExpression: "Monastic composure, clean thermal steam steam, absolute organic dining",
        moodboardSwatches: ["#FAF9F5", "#F4F3ED", "#D97706", "#2B2A27"]
      }
    },
    hero: {
      title: "Kappo Restraint",
      slogan: "Seasonal Shinto Earth Culinary Rituals & Aged Sake",
      quote: "“We cook slow charcoal-grilled local mountain greens and hand-sliced line-caught fresh sea bream on unglazed volcanic clay.”",
      subtext: "Experience the ultimate silence of local mountain Wind-and-Earth windfalls. Each ingredient is hand-foraged, slowly plated on raw cracked pottery.",
      primaryCta: "RESERVE PRIVATE RESERVATION PLINTH"
    },
    products: [
      { id: "ws1", refCode: "REF-KAP-01", title: "12-Course Seasonal Chef Kappo Feast", description: "Bespoke seasonal wind-and-earth chef counter. Hand-curated fire-grilled mountain fish, mountain herb distillations.", price: "¥1,850 CNY", tag: "Booking Required" },
      { id: "ws2", refCode: "REF-LEM-02", title: "Rare Junmai Daiginjo Bottle (Wabi Spec)", description: "Slow drip cold-processed natural sake, fermented over 12 months in Japanese cedar trunks.", price: "¥2,200 CNY", tag: "Few Remaining" }
    ],
    story: {
      concept: "Sensory Wind-and-Earth Triggers",
      theme: "Damp river stones, charred cedar charcoal smoke, and unglazed volcanic clay tableware.",
      details: "No massive banners, gradients, or promotional taglines. Only the honest layout coordinates of delicious and tranquil slow-cooked foods.",
      trigger: "Charred cedar bark, damp limestone morning steps, vintage unglazed ceramic dust.",
      heritage: "EST. 2018 • KYOTO / CHENGDU"
    },
    footer: {
      tagline: "Slow-roasted liquids and cold raw fish for quiet observation.",
      coordinates: "Kyoto, Japan • 35.0116° N, 135.7681° E",
      copyright: "© 2026 WABI-SABI KAPPO. ALL SACRED CHARTERS RETAINED."
    },
    bgColor: "#FAF9F5",
    textColor: "#2B2A27",
    accentColor: "#D97706",
    fontDisplay: "font-serif"
  },
  {
    id: "nordic-millet-sourdough",
    title: "白之物语原麦发酵 (Maison Blanc Clean Sourdough)",
    brandStyle: "北欧极地原麦36h发酵 (Nordic Arctic Bakery)",
    author: "Marcus W.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&q=80",
    likes: "2.5K",
    views: "15K",
    initial: "MB",
    category: "餐馆食品",
    coverImage: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80",
    badge: "New",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Luxury",
      behavioral_dna: {
        interactionPatterns: ["Soft flour dust hover zoom", "Progressive bake state reveals", "Linen towel drag stagger"],
        animationCurves: ["cubic-bezier(0.2, 0.8, 0.2, 1)", "ease-out-smooth"],
        microInteractions: ["Flour powder puff effects", "Crispy crust crackle sounds simulation"],
        gridRatios: "Nordic Hearth Pro Grid System"
      },
      semantic_dna: {
        archetype: "The Grain Guardian",
        valueProps: ["36-Hour Cold-Fermentation Drafts", "Danish Organic Rye Flour Husks", "Botanical Scoring Handcrafts"],
        inspirationSource: "Soft flour dust, linen baker proofing sheets, and wood ovens.",
        emotionalExpression: "Warm, cozy, aromatic, honest flour baking",
        moodboardSwatches: ["#FAF9F6", "#F3F1EC", "#8C7E6A", "#332F2A"]
      }
    },
    hero: {
      title: "Wild Sourdough Yeast",
      slogan: "Nordic Arctic Organic Cold-Fermented Loaves",
      quote: "“Fermented for 36 hours under cold Copenhagen breeze drafts to lock in deep wild yeast lactic complexity and thick, crispy caramelized golden shells.”",
      subtext: "Designed with clean organic white flour textures, rustic gray slate surfaces, and gorgeous hand-scored botanic leaves shapes.",
      primaryCta: "PRE-ORDER TOMORROW'S FLOUR BAKES"
    },
    products: [
      { id: "mb1", refCode: "REF-SOUR-01", title: "Heirloom Danish Organic Sourdough Boule", description: "Wild yeast sourdough baked in stone hearths. Extensively dark charred crust, complex airy crumb structure, moist interior texture.", price: "¥68 CNY", tag: "Baked At Sunrise" },
      { id: "mb2", refCode: "REF-SOUR-02", title: "Flax Seed Cold-Press Nordic Snack Bar", description: "Rich mix of roasted pumpkin, sunflower and flax seeds bound with organic local honey and sea salt crystals.", price: "¥28 CNY", tag: "Organic Pantry" }
    ],
    story: {
      concept: "Slow Thermal Sourdough Baking",
      theme: "Soft white wheat powder, raw linen baker proofing blankets, steam-baked charcoal hearths.",
      details: "No colorful wrappers or plastic foils. Each loaf is hand-signed and neatly wrapped in heavy unbleached butcher paper sheets.",
      trigger: "Steamed grain cores, freshly sliced warm loaves, wood smoke aromas.",
      heritage: "EST. 2021 • COPENHAGEN, DENMARK"
    },
    footer: {
      tagline: "Artisanal slow bakes built with organic northern dust.",
      coordinates: "Copenhagen, Denmark • 55.6761° N, 12.5683° E",
      copyright: "© 2026 MAISON BLANC ORGANICS. ALL RIGHTS RETAINED."
    },
    bgColor: "#FAF9F6",
    textColor: "#332F2A",
    accentColor: "#8C7E6A",
    fontDisplay: "font-sans-display"
  },
  {
    id: "staple-cashmere-wholesale",
    title: "内蒙大宗顶级羊绒订货展厅 (Cashmere Raw Source B2B Hall)",
    brandStyle: "大宗原料分级定价与大宗下单 (High-End Cashmere B2B)",
    author: "Elena M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    likes: "1.5K",
    views: "10K",
    initial: "C2",
    category: "批发系统",
    coverImage: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    brandGenome: {
      stylePreset: "Minimalist",
      moodPreset: "Luxury",
      behavioral_dna: {
        interactionPatterns: ["Wholesale list multi-select rapid bulk", "Dossier download progress bar reveal", "Verification certificates hover zoom"],
        animationCurves: ["cubic-bezier(0.16, 1, 0.3, 1)", "ease-out-smooth"],
        microInteractions: ["Tiered discount math calculator", "MOQ limits warning indicators"],
        gridRatios: "Symmetrical B2B Matrix Inventory Grid"
      },
      semantic_dna: {
        archetype: "The Supply Governor",
        valueProps: ["Inner Mongolia Long-Staple Grade-A Raw Cashmere Cones", "Transparent Raw Traceability Credentials", "No-intermediary Wholesaler pricing structure"],
        inspirationSource: "Raw spinning cylinders, yarn cards, lab quality certification papers.",
        emotionalExpression: "Highly useful, professional, organized, trustworthy",
        moodboardSwatches: ["#FAF9F6", "#EDEBE9", "#7D756D", "#1C1C1E"]
      }
    },
    hero: {
      title: "Bulk Raw Fiber Security",
      slogan: "Inner Mongolia Grade-A Long Staple Raw Cashmere Cones",
      quote: "“We supply raw undyed organic cashmere cones and fine count yarns direct to premium global knit houses with strict SGS audit certificates.”",
      subtext: "Designed in high informational density. Clear MOQ details cards, tiered bulk-order pricing sheets, and direct technical fabric analysis boards.",
      primaryCta: "ACQUIRE BULK SAMPLES DOSSIER"
    },
    products: [
      { id: "raw1", refCode: "REF-CASH-01", title: "Undyed Ivory Raw Cashmere Cone (Fine-Staple)", description: "Premium long-staple cashmeres (15.2um staple width, 36mm staple length). Minimum order 50kg. Perfect for knit gauges 12-16.", price: "¥1,850 CNY/kg (MOQ 50kg)", tag: "MOQ: 50kg" },
      { id: "raw2", refCode: "REF-CASH-02", title: "2/28nm Coarse Weave Double-Warp Yarn Cone", description: "Highly durable spun cashmere yarn on paper cones. Hand-tested under tension. Optimized for premium blanket and heavyweight cardigan production.", price: "¥2,100 CNY/kg (MOQ 20kg)", tag: "MOQ: 20kg" }
    ],
    story: {
      concept: "Structured Textile Integrity",
      theme: "Oatmeal fibers texture paired with high contrast technical lists and certification documents.",
      details: "No sales marketing copy or decorative filters. Clean B2B dashboard layouts optimized for buying agents or sourcing directors.",
      trigger: "Spoons of coarse yarn, raw lanolin starch fragrance, freshly printed inventory files.",
      heritage: "EST. 1995 • ULAANBAATAR / HONG KONG"
    },
    footer: {
      tagline: "Digital B2B wholesale platform for high-end knitwear.",
      coordinates: "Ulaanbaatar, Mongolia • 47.9188° N, 106.9176° E",
      copyright: "© 2026 MONGOLIA RAW SPINNING INT. ALL RIGHTS RETAINED."
    },
    bgColor: "#FAF9F6",
    textColor: "#111111",
    accentColor: "#7D756D",
    fontDisplay: "font-sans-display"
  },
  {
    id: "fluid-silver-artisan",
    title: "Knot Studio 熔流细金工坊 (Knot Studio Artisan Jewelry)",
    brandStyle: "熔流纯银首饰微信微商专属 (Social Engage Jewelry)",
    author: "Elena M.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    likes: "3.5K",
    views: "19K",
    initial: "KS",
    category: "微商网购",
    coverImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
    badge: "Popular",
    brandGenome: {
      stylePreset: "Avant-Garde",
      moodPreset: "Luxury",
      behavioral_dna: {
        interactionPatterns: ["Share card builder slide", "WeChat VIP level tracker reveal", "High speed buy drawer popup"],
        animationCurves: ["cubic-bezier(0.16, 1, 0.3, 1)", "spring(1.2, 85, 10)"],
        microInteractions: ["Liquid silver chrome glare hover shimmer", "Flash coupon claim visual ripple"],
        gridRatios: "WeChat Mobile Tall Grid Style (16:9)"
      },
      semantic_dna: {
        archetype: "The Social Alchemist",
        valueProps: ["925 Torch-Melted Sterling Liquid Silver", "Artisan Community Growth Loyalty System", "Bespoke Shareable Moments Canvas"],
        inspirationSource: "Melted silver pools, glowing copper burners, organic pearl ridges.",
        emotionalExpression: "Chalky warm cream tones, high contrast shiny chrome objects, quick sharing focus",
        moodboardSwatches: ["#FAF8F5", "#F2ECE3", "#A1A1A1", "#0F0F0F"]
      }
    },
    hero: {
      title: "Liquid Sterling Silver Rings",
      slogan: "Hand-Heated 925 Organic Liquid Silver Wearables",
      quote: "“Every ring is a wearable miniature liquid sculpture. We melt sterling silver with high temperature torch jets to capture fluid chaotic moments of water on fire.”",
      subtext: "Deeply tailored for social sharing networks. Enjoy exclusive customized membership benefits, generate exquisite lookbook posters, and earn credits.",
      primaryCta: "COLLECT SOCIAL INSIDER BENEFITS"
    },
    products: [
      { id: "ins1", refCode: "REF-KNOT-01", title: "Artisanal Liquid Droplets Silver Ring", description: "Individually hand-cast in Beijing. Organic textured silver loops, high-polish liquid gloss varnish coating, comfortable matching inner ring bevels.", price: "¥890 CNY", tag: "Hot Seller" },
      { id: "ins2", refCode: "REF-KNOT-02", title: "Asymmetric Molten Baroque Pearl Earring", description: "Select lustrous freshwater baroque pearl suspended on a molten liquid silver node. Raw beauty, completely unique on each piece.", price: "¥1,260 CNY", tag: "Insider Exclusive" }
    ],
    story: {
      concept: "Community Artisanal Jewelry Studio",
      theme: "Warm chalky clay plaster backdrop with ultra shiny mercury-like jewelry reflection visuals.",
      details: "No boring default grid rows. Interactive social boutique layout designed to trigger sharing cards, dynamic discount tiers, and custom lookbook prints.",
      trigger: "Gas torch fire hiss, ticking beads on brass wires, pure clean sterling silver drops.",
      heritage: "EST. 2023 • SEOUL / BEIJING"
    },
    footer: {
      tagline: "Handcrafted miniature silver sculptures for everyday presence.",
      coordinates: "Beijing, China • 39.9042° N, 116.4074° E",
      copyright: "© 2026 KNOT LIQUID ARTISANS. WECHAT CORE REGISTERED."
    },
    bgColor: "#FAF8F5",
    textColor: "#0F0F0F",
    accentColor: "#A1A1A1",
    fontDisplay: "font-sans-display"
  },
  {
    id: "zen-meditation-app",
    title: "Prana 呼吸冥想维度音疗馆 (Prana Pure Resonance App)",
    brandStyle: "双耳拍频呼吸能量重置 (Cosmic Balance & Sound)",
    author: "Constantin V.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    likes: "4.8K",
    views: "29K",
    initial: "PR",
    category: "其他",
    coverImage: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?auto=format&fit=crop&w=800&q=80",
    badge: "Premium",
    brandGenome: {
      stylePreset: "Future-Ism",
      moodPreset: "Silent",
      behavioral_dna: {
        interactionPatterns: ["Binaural breathing wave rise-fall", "Smooth custom audio loader stagger", "Glow node connection hover"],
        animationCurves: ["cubic-bezier(0.22, 1, 0.36, 1)", "spring(1, 40, 18)"],
        microInteractions: ["Audio sine wave vibration ripple", "Breath count timing lock HUD"],
        gridRatios: "Celestial Spatial Gravity Proportions"
      },
      semantic_dna: {
        archetype: "The Cosmic Purist",
        valueProps: ["Acougasm Binaural Beats Resonance", "Diaphragmatic Expansion Loop Guidance", "1-on-1 Personalized Frequency Bath Session"],
        inspirationSource: "Binaural pitch frequencies, celestial black sands, deep brass gongs.",
        emotionalExpression: "Deep Obsidian canvas colors, glowing gold celestial particles, peaceful breathing rhythm",
        moodboardSwatches: ["#0A0A0A", "#1D160E", "#D4AF37", "#FFFFFF"]
      }
    },
    hero: {
      title: "Prana Diaphragmatic Balance",
      slogan: "Pure Soundwaves & Bin-Aural Frequencies App",
      quote: "“Reset your kinetic internal speed. We synthesize warm bass acoustic hums to guide your inhalation loops and calm standard nerve noise.”",
      subtext: "Designed in deep obsidian canvas spaces. Interactive fluid audio visualizers, custom breathing counter grids, and direct booking plinths to schedule your bespoke sound bath sessions.",
      primaryCta: "START AMBIENT SINE SOUNDWAVE"
    },
    products: [
      { id: "pra1", refCode: "REF-SND-01", title: "Bespoke 1-on-1 Frequency Sound Bath Session", description: "Personalized online acoustic wave calibration. Utilizes double Tibetan brass gongs, calibrated binaural beats, and real-time biometric breathing guide.", price: "¥880 CNY", tag: "Live Booking Plinth" },
      { id: "pra2", refCode: "REF-SND-02", title: "Pure Resonance Grounding Masterclass (Full Lifetime)", description: "Archival sound packs and step-by-step guides helping you master spatial audio grounding therapies in your home audio setup.", price: "¥1,890 CNY", tag: "Lifetime Pass" }
    ],
    story: {
      concept: "Spatial Gravity Resonance",
      theme: "Deep obsidian dark canvases, glowing golden celestial dots, and warm organic wave animations.",
      details: "An immersive sensory website design constructed without standard box borders. Focus is oriented towards the slow inhalation timer loops.",
      trigger: "Linen cushion, brass chime resonance, fresh morning mist, incense smoke trails.",
      heritage: "EST. 2025 • TIBET / ZURICH"
    },
    footer: {
      tagline: "Calibrated soundwaves restoring spatial human equilibrium.",
      coordinates: "Lhasa, Tibet • 29.6524° N, 91.1172° E",
      copyright: "© 2026 PRANA FREQUENCY INC. COSMIC REGISTERED."
    },
    bgColor: "#0A0A0A",
    textColor: "#FFFFFF",
    accentColor: "#D4AF37",
    fontDisplay: "font-serif"
  }
];

// v0 Style Quick Starter Pills
const QUICK_PROMPT_PILLS = [
  { text: "Aesop文学植物学官网", icon: "🌿", prompt: "设计一个充满文学与植物学叙事的高端护肤品牌官网，整体氛围像Aesop一样极简与克制。" },
  { text: "Lemaire高级穿搭慵懒派", icon: "🧥", prompt: "为服装公司设计一个展现羊绒针织细腻编织工艺和高级慵懒廓形的品牌官网，氛围像Lemaire一样。" },
  { text: "Teenage声学铝合金极客", icon: "🎹", prompt: "设计一个展示高精度沙丝银铝合金合唱器的百货电器买手店，视觉界面像Wallpaper杂志一样高雅。" },
  { text: "侘寂割烹时令主厨餐桌", icon: "🍣", prompt: "打造一家供应风土料理与自然酒的餐馆官网，需要高感官食材溯源、侘寂美学与主厨手记排版。" }
];

const CAT_TABS = [
  "All",
  "品牌官网",
  "服装公司",
  "百货电器",
  "餐馆食品",
  "批发系统",
  "微商网购",
  "其他"
];

export function resolveTemplateGenome(item: CuratedTemplate): BrandGenome {
  if (item.brandGenome) return item.brandGenome;

  // Extremely beautiful and robust fallback genome so newly added templates through generator also scale correctly
  return {
    stylePreset: "Minimalist",
    moodPreset: "Luxury",
    behavioral_dna: {
      interactionPatterns: ["Plush floating scroll delays", "Progressive content transparency offsets"],
      animationCurves: ["cubic-bezier(0.16, 1, 0.3, 1)", "spring(1, 80, 12)"],
      microInteractions: ["Monotrace coordinate hover halos", "Symmetrical layout coordinate adjustments"],
      gridRatios: "AESTHETIC DEVIATION RATIO (0.618:1)"
    },
    semantic_dna: {
      archetype: "The Silent Purist",
      valueProps: ["Pure untouched matte surfaces", "Strict unadorned structural typography", "Sacred breathing silence gaps"],
      inspirationSource: "Deep unpolished stone boards and fresh linen textile weaves.",
      emotionalExpression: "Serene, sovereign, composed, intellectually deep",
      moodboardSwatches: ["#FAF9F6", "#E5E5E9", "#A3A3A3", "#0F0F0F"]
    }
  };
}

interface AestheticProductMediaProps {
  product: {
    id: string;
    refCode: string;
    title: string;
    description: string;
    price: string;
    tag: string;
    silhouette?: string;
    image?: string;
  };
  textColor: string;
}

const AestheticProductMedia: React.FC<AestheticProductMediaProps> = ({ product, textColor }) => {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const mediaRef = React.useRef<HTMLDivElement>(null);
  const [translateY, setTranslateY] = React.useState(0);
  const [zoomLevel, setZoomLevel] = React.useState(1);
  const [hovering, setHovering] = React.useState(false);
  const [mousePos, setMousePos] = React.useState({ x: 50, y: 50 });

  React.useEffect(() => {
    const parentPane = document.getElementById("active-template-scroll-pane");
    const scrollTarget = parentPane || window;

    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const parentRect = parentPane 
        ? parentPane.getBoundingClientRect() 
        : { top: 0, height: window.innerHeight };

      const parentCenter = parentRect.top + parentRect.height / 2;
      const elementCenter = rect.top + rect.height / 2;
      
      // Slow-speed subtle parallax calculation
      const diff = elementCenter - parentCenter;
      const calculatedShift = diff * -0.05; // 0.05 is the slow speed
      // Constrain shift to ±15px to keep a clean luxury layout
      const clampedShift = Math.max(-15, Math.min(15, calculatedShift));
      
      setTranslateY(clampedShift);
    };

    // Run once on mount to establish position
    const timer = setTimeout(handleScroll, 100);

    scrollTarget.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      clearTimeout(timer);
      scrollTarget.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [product.id]);

  // Touch & Mouse triggers for Hover-To-Zoom and subtle panning magnification effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!mediaRef.current) return;
    const rect = mediaRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setMousePos({ x, y });
  };

  const hasImage = !!product.image;

  return (
    <div 
      ref={containerRef}
      className="mt-4 pt-4 border-t border-current/[0.05] relative overflow-hidden h-36 w-full bg-current/[0.012] rounded-xl flex items-center justify-center select-none cursor-crosshair group"
      style={{
        perspective: "1000px"
      }}
      onMouseEnter={() => {
        setHovering(true);
        setZoomLevel(1.15); // Subtle magnification zoom ratio (e.g. 1.15x)
      }}
      onMouseLeave={() => {
        setHovering(false);
        setZoomLevel(1);
        setMousePos({ x: 50, y: 50 });
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Visual blueprint background grid lines */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(ellipse_at_center,#000_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.02] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:20px_20px] pointer-events-none" />

      {/* Floating coordinates indicator in corner */}
      <div className="absolute bottom-2 right-2 text-[6.5px] font-mono opacity-25 uppercase tracking-widest z-10 pointer-events-none">
        {hovering ? `ZOOM 115% [${Math.round(mousePos.x)}%, ${Math.round(mousePos.y)}%]` : "AESTHETIC SPEC"}
      </div>

      <div 
        ref={mediaRef}
        className="w-full h-full relative flex items-center justify-center overflow-hidden"
        style={{
          transform: `translateY(${translateY}px)`,
          transition: hovering 
            ? "transform 0.1s ease-out" 
            : "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)"
        }}
      >
        <div 
          className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-out relative"
          style={{
            transform: `scale(${zoomLevel})`,
            transformOrigin: `${mousePos.x}% ${mousePos.y}%`
          }}
        >
          {hasImage ? (
            <img 
              src={product.image} 
              alt={product.title}
              className="w-full h-full object-cover opacity-80 filter saturate-50 contrast-125"
              referrerPolicy="no-referrer"
            />
          ) : (
            // Exquisite high aesthetics fallback silhouette graphics
            <div className="flex items-center justify-center w-full h-full p-6">
              {product.silhouette === "arch_column" && (
                <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-current fill-none opacity-50" strokeWidth="1.2">
                  <rect x="36" y="25" width="28" height="60" rx="1" />
                  <path d="M 40 55 A 10 10 0 0 1 60 55" />
                  <path d="M 40 55 L 43 85" />
                  <path d="M 60 55 L 57 85" />
                  <circle cx="50" cy="40" r="14" strokeDasharray="2,3" className="opacity-40" />
                  <line x1="28" y1="85" x2="72" y2="85" />
                  <line x1="33" y1="25" x2="67" y2="25" />
                </svg>
              )}
              {product.silhouette === "incense_crucible" && (
                <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-current fill-none opacity-50" strokeWidth="1.2">
                  <line x1="50" y1="5" x2="50" y2="38" strokeDasharray="3,3" />
                  <line x1="32" y1="12" x2="38" y2="38" opacity="0.6" strokeDasharray="3,3" />
                  <line x1="68" y1="12" x2="62" y2="38" opacity="0.6" strokeDasharray="3,3" />
                  <path d="M 28 38 C 28 72, 72 72, 72 38 Z" />
                  <path d="M 28 38 Q 50 25 72 38" />
                  <line x1="50" y1="46" x2="50" y2="58" />
                  <line x1="44" y1="52" x2="56" y2="52" />
                  <circle cx="50" cy="72" r="3.5" />
                </svg>
              )}
              {product.silhouette === "refectory_plinth" && (
                <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-current fill-none opacity-50" strokeWidth="1.2">
                  <polygon points="12,38 88,38 78,50 22,50" />
                  <path d="M 26 50 L 26 82 L 38 82 L 38 50 Z" />
                  <path d="M 62 50 L 62 82 L 74 82 L 74 50 Z" />
                  <line x1="8" y1="82" x2="92" y2="82" />
                  <path d="M 50 15 L 50 82" strokeDasharray="2,3" className="opacity-30" />
                  <circle cx="50" cy="44" r="10" strokeDasharray="2,3" className="opacity-30" />
                </svg>
              )}
              {!product.silhouette && (
                // Super elegant organic crystal sacred shape for generic items
                <svg viewBox="0 0 100 100" className="w-16 h-16 stroke-current fill-none opacity-40 animate-pulse" strokeWidth="1">
                  <polygon points="50,15 80,45 80,55 50,85 20,55 20,45" />
                  <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="3,3" />
                  <line x1="20" y1="50" x2="80" y2="50" strokeDasharray="3,3" />
                  <circle cx="50" cy="50" r="18" className="opacity-30" />
                </svg>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface TemplateStorefrontProps {
  logAction: (msg: string) => void;
  onEditInV0?: (template: CuratedTemplate) => void;
}

export default function TemplateStorefront({ logAction, onEditInV0 }: TemplateStorefrontProps) {
  // Core generator state
  const [activeTab, setActiveTab] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [promptInput, setPromptInput] = useState<string>("");
  const [modelDropdown, setModelDropdown] = useState<string>("v0 Max");
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [selectedSort, setSelectedSort] = useState<"Newest" | "Popular" | "Name">("Popular");

  // Advanced DNA taxonomy filters & genome sheet drawer states
  const [selectedStylePreset, setSelectedStylePreset] = useState<string>("All");
  const [selectedMoodPreset, setSelectedMoodPreset] = useState<string>("All");
  const [genomeDetailTarget, setGenomeDetailTarget] = useState<CuratedTemplate | null>(null);

  // Dynamic sandbox code compilation & generation simulators
  const [isCompiling, setIsCompiling] = useState(false);
  const [compilationProgress, setCompilationProgress] = useState(0);
  const [compilationStatus, setCompilationStatus] = useState("");

  // Favorites library state
  const [favorites, setFavorites] = useState<string[]>(["aesop-botanical-lab", "lemaire-cashmere-study", "braun-dieter-rams"]);

  // Active Template Previewing & Customizing States
  const [allTemplates, setAllTemplates] = useState<CuratedTemplate[]>(BOUTIQUE_TEMPLATES);
  const [selectedTemplate, setSelectedTemplate] = useState<CuratedTemplate | null>(null);
  const [quickViewId, setQuickViewId] = useState<string | null>(null);
  const [previewDevice, setPreviewDevice] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const [activePreviewSection, setActivePreviewSection] = useState<"hero" | "products" | "story" | "footer">("hero");
  const [previewTab, setPreviewTab] = useState<"ui" | "code">("ui");

  // Customization Form State (live values updating inside the iframe representation)
  const [customTitle, setCustomTitle] = useState("");
  const [customSlogan, setCustomSlogan] = useState("");
  const [customAccent, setCustomAccent] = useState("");
  const [customScale, setCustomScale] = useState<"default" | "oversized" | "condensed">("default");
  const [monogramText, setMonogramText] = useState<string>("");
  const [isSaved, setIsSaved] = useState<boolean>(false);

  // Edit Prompt State for the Side-by-side editor chat AI tool
  const [aiEditorPrompt, setAiEditorPrompt] = useState("");
  const [editorHistory, setEditorHistory] = useState<Array<{ sender: "user" | "v0", text: string }>>([
    { sender: "v0", text: "Successfully initialized premium template code blocks! Input instructions here to dynamically refine layout proportions, typography, margins, or color moods via AI simulation." }
  ]);

  // Toggle Favorite Action
  const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      if (prev.includes(id)) {
        logAction(`Storefront: Removed project template '${id}' from storage.`);
        return prev.filter(item => item !== id);
      } else {
        logAction(`Storefront: Saved project template '${id}' to collection.`);
        return [...prev, id];
      }
    });
  };

  // Live prompt submission - Simulates v0 generating code
  const handleGeneratePrompt = (customPromptText?: string) => {
    const targetPrompt = customPromptText || promptInput;
    if (!targetPrompt.trim()) return;

    logAction(`Storefront: Dispatched prompt code parsing cycle: "${targetPrompt}"`);
    setPromptInput("");
    setIsCompiling(true);
    setCompilationProgress(5);
    setCompilationStatus("Initializing AI Generation Context...");

    // Simulated staggered compilation states
    const steps = [
      { progress: 20, msg: "Parsing design guidelines and layout variables..." },
      { progress: 45, msg: "Synthesizing minimal light component architecture..." },
      { progress: 70, msg: "Applying elite margins and typography ratios..." },
      { progress: 95, msg: "Compiling standalone React application code module..." },
      { progress: 100, msg: "Build completed successfully!" }
    ];

    steps.forEach((step, idx) => {
      setTimeout(() => {
        setCompilationProgress(step.progress);
        setCompilationStatus(step.msg);
        if (step.progress === 100) {
          setTimeout(() => {
            setIsCompiling(false);
            // Dynamic routing based on prompt keywords to load a preview instantly
            const lowerPrompt = targetPrompt.toLowerCase();
            let templateToLoad = BOUTIQUE_TEMPLATES[0]; // default Nano Banana
            if (lowerPrompt.includes("kyoto") || lowerPrompt.includes("coffee")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "kyoto-coffee") || BOUTIQUE_TEMPLATES[3];
            } else if (lowerPrompt.includes("paris") || lowerPrompt.includes("wardrobe") || lowerPrompt.includes("hermes") || lowerPrompt.includes("living")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "parisian-minimal") || BOUTIQUE_TEMPLATES[2];
            } else if (lowerPrompt.includes("apothecary") || lowerPrompt.includes("aesop") || lowerPrompt.includes("balm") || lowerPrompt.includes("skin")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "simplicity-apothecary") || BOUTIQUE_TEMPLATES[6];
            } else if (lowerPrompt.includes("brutalist") || lowerPrompt.includes("photography") || lowerPrompt.includes("lens") || lowerPrompt.includes("gallery")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "3d-gallery") || BOUTIQUE_TEMPLATES[4];
            } else if (lowerPrompt.includes("saas") || lowerPrompt.includes("bill") || lowerPrompt.includes("brillance")) {
              templateToLoad = BOUTIQUE_TEMPLATES.find(t => t.id === "brillance-saas") || BOUTIQUE_TEMPLATES[1];
            }
            handleOpenPreview(templateToLoad);
            addEditorSystemAlert(`AI generated a luxury layout customized according to: "${targetPrompt}". Applied "${templateToLoad.title}" frame blueprint variables.`);
          }, 600);
        }
      }, (idx + 1) * 600);
    });
  };

  const addEditorSystemAlert = (text: string) => {
    setEditorHistory(prev => [...prev, { sender: "v0", text }]);
  };

  // Filter Logic matching categories & text updates
  const filteredTemplates = useMemo(() => {
    let result = [...allTemplates];

    // Advanced Taxonomy: Style Preset Filter
    if (selectedStylePreset !== "All") {
      result = result.filter(item => resolveTemplateGenome(item).stylePreset === selectedStylePreset);
    }

    // Advanced Taxonomy: Mood Preset Filter
    if (selectedMoodPreset !== "All") {
      result = result.filter(item => resolveTemplateGenome(item).moodPreset === selectedMoodPreset);
    }

    // Category Tabs (Fashion, Luxury Bags, Coffee, Beauty)
    if (activeTab !== "All") {
      result = result.filter(item => item.category === activeTab);
    }

    // Text Search unified with promptInput
    if (promptInput.trim().length > 0) {
      const q = promptInput.toLowerCase();
      result = result.filter(item => 
        item.title.toLowerCase().includes(q) ||
        item.brandStyle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q)
      );
    }

    // Sorting Options
    if (selectedSort === "Name") {
      result.sort((a, b) => a.title.localeCompare(b.title));
    } else if (selectedSort === "Popular") {
      // Sort primarily by likes (higher first)
      result.sort((a, b) => parseFloat(b.likes) - parseFloat(a.likes));
    }

    return result;
  }, [allTemplates, activeTab, searchQuery, selectedSort, selectedStylePreset, selectedMoodPreset]);

  // Open Preview Modal Simulator
  const handleOpenPreview = (template: CuratedTemplate) => {
    setSelectedTemplate(template);
    // Bind template defaults
    setCustomTitle(template.hero.title);
    setCustomSlogan(template.hero.slogan);
    setCustomAccent(template.accentColor);
    setCustomScale("default");
    setMonogramText(template.initial);
    setActivePreviewSection("hero");
    setPreviewTab("ui");
    setIsSaved(false);
    logAction(`Storefront: Initialized real-time simulation sandbox for '${template.title}'`);
  };

  // Dynamic code editor update triggers, simulating the AI agent updating the React file code on client instruction
  const handleExecuteAIEditorPrompt = () => {
    if (!aiEditorPrompt.trim()) return;

    const userMsg = aiEditorPrompt;
    setAiEditorPrompt("");
    setEditorHistory(prev => [...prev, { sender: "user", text: userMsg }]);

    logAction(`AI Sandbox: Received request: "${userMsg}"`);
    setIsCompiling(true);
    setCompilationProgress(30);
    setCompilationStatus("Scanning React workspace rules...");

    setTimeout(() => {
      setCompilationProgress(75);
      setCompilationStatus("Applying customized UI attributes...");

      setTimeout(() => {
        setCompilationProgress(100);
        setIsCompiling(false);

        // Parse and change state based on standard keywords
        const lower = userMsg.toLowerCase();
        let feedback = "Successfully compiled! Modified your active code block to incorporate custom guidelines. Check out the updated Live Preview.";
        
        if (lower.includes("title") || lower.includes("heading") || lower.includes("name")) {
          setCustomTitle("Customized Live Atelier");
          feedback = "Updated absolute layout header component and title properties to 'Customized Live Atelier'.";
        } else if (lower.includes("color") || lower.includes("green") || lower.includes("blue") || lower.includes("red") || lower.includes("accent")) {
          setCustomAccent("#2E7D32"); // sage green placeholder
          feedback = "Adjusted CSS accent palette properties to sophisticated botanical green values.";
        } else if (lower.includes("slogan") || lower.includes("subtext") || lower.includes("quote")) {
          setCustomSlogan("A study in absolute visual control");
          feedback = "Refined brand slogan to: 'A study in absolute visual control' inside the lookbook container.";
        } else if (lower.includes("large") || lower.includes("big") || lower.includes("scale") || lower.includes("oversize")) {
          setCustomScale("oversized");
          feedback = "Adjusted typography size factors scaling headings and padding matrices up +15%.";
        } else if (lower.includes("small") || lower.includes("condensed") || lower.includes("tight")) {
          setCustomScale("condensed");
          feedback = "Condensed margins and typography size factors scaling margins down -10%.";
        }

        setEditorHistory(prev => [...prev, { sender: "v0", text: feedback }]);
        logAction(`AI Sandbox: ${feedback}`);
      }, 700);
    }, 700);
  };

  const handleUseTemplate = () => {
    logAction(`Storefront: Executed export module call. Template configured as live brand.`);
    alert(`Applied '${selectedTemplate?.title}' properties (Custom title: "${customTitle || selectedTemplate?.hero.title}") as your main production workspace layout.`);
  };

  const handleSaveCustomization = () => {
    setIsSaved(true);
    logAction(`Storefront: Cataloged custom template attributes.`);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const handleDownloadTemplateAssets = () => {
    if (!selectedTemplate) {
      logAction("Export Error: No active template loaded for structured asset compilation.");
      return;
    }
    
    // Construct premium structured JSON payload representation
    const payload = {
      platform: "V0.dev Cosmos Core",
      compliance_status: "PASSED",
      exported_at: new Date().toISOString(),
      template_id: selectedTemplate.id,
      template_title: selectedTemplate.title,
      category: selectedTemplate.category,
      brand_style: selectedTemplate.brandStyle,
      author: selectedTemplate.author,
      badge: selectedTemplate.badge,
      
      customized_settings: {
        title: customTitle || selectedTemplate.hero.title,
        slogan: customSlogan || selectedTemplate.hero.slogan,
        monogram: monogramText || selectedTemplate.initial,
        accent_color: customAccent || selectedTemplate.accentColor,
        scale_proportion: customScale
      },
      
      visual_dna: {
        bg_color: selectedTemplate.bgColor,
        text_color: selectedTemplate.textColor,
        display_font: selectedTemplate.fontDisplay,
        body_font: selectedTemplate.fontBody,
        initial_monogram: selectedTemplate.initial,
        heritage_story: selectedTemplate.story
      },
      
      active_color_palette: {
        background: selectedTemplate.bgColor,
        foreground: selectedTemplate.textColor,
        brand_accent: customAccent || selectedTemplate.accentColor,
        subtle_border_opaque: `${selectedTemplate.textColor}1A`,
        subtle_border_transparent: `${selectedTemplate.textColor}0D`
      },
      
      products_catalog: selectedTemplate.products,
      footer_settings: selectedTemplate.footer
    };

    try {
      // Serialize and download JSON
      const jsonStr = JSON.stringify(payload, null, 2);
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(jsonStr);
      const downloadAnchor = document.createElement("a");
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", `v0_${selectedTemplate.id}_export.json`);
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      
      logAction(`Export Dynamic: Successfully compiled configuration files. Downloaded '${selectedTemplate.title}' live brand coordinates JSON bundle.`);
      addEditorSystemAlert(`Downloaded '${selectedTemplate.title}' custom assets configuration bundle!`);
    } catch (err) {
      console.error("Failed to generate file download for layout assets", err);
      logAction("Export Error: Asset packaging run faced unexpected stream interrupt.");
    }
  };

  const handleUploadTemplateAssets = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const fileReader = new FileReader();
    fileReader.onload = (event) => {
      try {
        const jsonContent = event.target?.result as string;
        const uploaded = JSON.parse(jsonContent);

        // Basic validation of uploaded JSON format
        if (!uploaded || typeof uploaded !== "object") {
          throw new Error("Invalid JSON structure: Root node is not a dictionary.");
        }

        // Check if there is a matching template
        const templateId = uploaded.template_id;
        let matchedTemplate = allTemplates.find(t => t.id === templateId);

        if (matchedTemplate) {
          // Case A: Exists. Let's load the template and apply customizing overrides!
          logAction(`Uploader: Found cached template blueprint match for '${matchedTemplate.title}'. Hydrating layout.`);
          
          setSelectedTemplate(matchedTemplate);
          
          // Hydrate customized settings override
          if (uploaded.customized_settings) {
            setCustomTitle(uploaded.customized_settings.title ?? matchedTemplate.hero.title);
            setCustomSlogan(uploaded.customized_settings.slogan ?? matchedTemplate.hero.slogan);
            setMonogramText(uploaded.customized_settings.monogram ?? matchedTemplate.initial);
            setCustomAccent(uploaded.customized_settings.accent_color ?? matchedTemplate.accentColor);
            setCustomScale(uploaded.customized_settings.scale_proportion ?? "default");
          } else {
            // Apply standard default values as fallback
            setCustomTitle(matchedTemplate.hero.title);
            setCustomSlogan(matchedTemplate.hero.slogan);
            setMonogramText(matchedTemplate.initial);
            setCustomAccent(matchedTemplate.accentColor);
            setCustomScale("default");
          }

          setActivePreviewSection("hero");
          setPreviewTab("ui");
          setIsSaved(false);

          addEditorSystemAlert(`Successfully uploaded and loaded custom assets for '${matchedTemplate.title}'!`);
          alert(`Success: Overlaid your custom '${matchedTemplate.title}' settings into the sandbox workspace.`);
        } else {
          // Case B: Create and inject a completely brand new CuratedTemplate
          const newId = templateId || `custom-upload-${Date.now()}`;
          const newTemplate: CuratedTemplate = {
            id: newId,
            title: uploaded.template_title || uploaded.customized_settings?.title || "Uploaded Custom Atelier",
            brandStyle: uploaded.brand_style || "Imported Sacred Symmetries",
            author: uploaded.author || "Guest Curator",
            avatar: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?auto=format&fit=crop&w=150&q=80",
            likes: "1.2K",
            views: "5.4K",
            initial: uploaded.customized_settings?.monogram || uploaded.visual_dna?.initial_monogram || "UP",
            category: (uploaded.category && ["Apps and Games", "Landing Pages", "Components", "Dashboards"].includes(uploaded.category)) 
              ? uploaded.category 
              : "Landing Pages",
            coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
            badge: "Premium",
            hero: {
              title: uploaded.customized_settings?.title || uploaded.template_title || "The Design of Raw Presences",
              slogan: uploaded.customized_settings?.slogan || "Bespoke Geometric Fluidity",
              quote: uploaded.visual_dna?.heritage_story?.concept 
                ? `“${uploaded.visual_dna.heritage_story.concept}”` 
                : "“A tactile tribute to modern proportions.”",
              subtext: uploaded.visual_dna?.heritage_story?.details || "Formulated with custom coordinates, fine lines, and clean layouts.",
              primaryCta: uploaded.hero?.primaryCta || "DISCOVER ARCHIVE"
            },
            products: uploaded.products_catalog || [
              { id: `up-p1-${Date.now()}`, refCode: "REF-UP-01", title: "Custom Formulation Unit 01", description: "Bespoke architectural layout element crafted securely.", price: "$1,200 USD", tag: "Uploaded" }
            ],
            story: {
              concept: uploaded.visual_dna?.heritage_story?.concept || "Monolithic Spatial Order",
              theme: uploaded.visual_dna?.heritage_story?.theme || "Polished stones, pristine margins, high-contrast dark lines.",
              details: uploaded.visual_dna?.heritage_story?.details || "The absolute restraint of user-driven uploads.",
              trigger: uploaded.visual_dna?.heritage_story?.trigger || "Wax seals, archival heavy linen textures, fresh spring wind.",
              heritage: uploaded.visual_dna?.heritage_story?.heritage || "EST. 2026 • DIGITAL ATELIER"
            },
            footer: {
              tagline: uploaded.footer_settings?.tagline || "Form reflecting structural code beauty.",
              coordinates: uploaded.footer_settings?.coordinates || "Atelier Workspace • 0.00° N, 0.00° E",
              copyright: uploaded.footer_settings?.copyright || "© 2026 ATELIER DESIGNS. ALL RIGHTS RESERVED."
            },
            bgColor: uploaded.visual_dna?.bg_color || uploaded.active_color_palette?.background || "#FFFFFF",
            textColor: uploaded.visual_dna?.text_color || uploaded.active_color_palette?.foreground || "#111111",
            accentColor: uploaded.customized_settings?.accent_color || uploaded.active_color_palette?.brand_accent || "#10B981",
            fontDisplay: uploaded.visual_dna?.display_font || "font-sans-display"
          };

          // Append to dynamic template library list
          setAllTemplates(prev => [newTemplate, ...prev]);
          
          // Select it and hydrate overrides
          setSelectedTemplate(newTemplate);
          setCustomTitle(uploaded.customized_settings?.title || newTemplate.hero.title);
          setCustomSlogan(uploaded.customized_settings?.slogan || newTemplate.hero.slogan);
          setMonogramText(uploaded.customized_settings?.monogram || newTemplate.initial);
          setCustomAccent(uploaded.customized_settings?.accent_color || newTemplate.accentColor);
          setCustomScale(uploaded.customized_settings?.scale_proportion || "default");
          
          setActivePreviewSection("hero");
          setPreviewTab("ui");
          setIsSaved(false);

          logAction(`Uploader: Dynamically registered brand new custom template: '${newTemplate.title}'`);
          addEditorSystemAlert(`Constructed brand new custom template '${newTemplate.title}' through premium asset loader successfully.`);
          alert(`Import Successful! Registered and activated completely new custom template '${newTemplate.title}' in your storefront.`);
        }
      } catch (err: any) {
        console.error("Failed to parse uploaded template asset file:", err);
        logAction(`Import Error: ${err.message || "Unreadable layout JSON stream."}`);
        alert(`Failed to load asset file: ${err.message || "Invalid template JSON format."}`);
      }
    };
    
    fileReader.readAsText(file);
    // Reset file input target value so the same file can be uploaded again if modified
    e.target.value = "";
  };

  // Copy simulated code
  const handleCopyCode = () => {
    const code = getMockCodeString();
    navigator.clipboard.writeText(code);
    logAction(`Storefront Code: Copied simulated lookbook React block.`);
    alert("Copied code module to clipboard!");
  };

  // Helper code renderer with live parameter extraction
  const getMockCodeString = () => {
    if (!selectedTemplate) return "";
    const activeAccent = customAccent || selectedTemplate.accentColor;
    const activeTitle = customTitle || selectedTemplate.hero.title;
    const activeSlogan = customSlogan || selectedTemplate.hero.slogan;
    const activeInit = monogramText || selectedTemplate.initial;

    return `import React, { useState } from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

/**
 * BRAND FOUNDATION ATELIER: ${selectedTemplate.title}
 * Style Model: ${selectedTemplate.brandStyle}
 * Created dynamically in White Cosmos v0 engine.
 */
export default function InteractiveAtelier() {
  const [monogram] = useState("${activeInit}");
  
  return (
    <div className="min-h-screen bg-[${selectedTemplate.bgColor}] text-[${selectedTemplate.textColor}] font-sans p-8 md:p-14 selection:bg-black selection:text-white">
      {/* Absolute minimalist label banner */}
      <div className="max-w-xl mx-auto space-y-8 select-none">
        <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-neutral-500 block">
          / ${activeInit} • ${activeSlogan}
        </span>
        
        <h1 className="text-4xl md:text-5xl font-light tracking-tighter leading-none uppercase">
          ${activeTitle}
        </h1>

        <p className="text-xs font-light leading-relaxed opacity-90 max-w-md">
          ${selectedTemplate.hero.subtext}
        </p>

        <blockquote className="border-l border-neutral-300 pl-4 py-0.5 italic text-xs text-neutral-600">
          ${selectedTemplate.hero.quote}
        </blockquote>

        <div className="pt-4">
          <button 
            className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition-all duration-300"
            style={{ 
              backgroundColor: "${selectedTemplate.textColor}", 
              className: "hover:opacity-90" 
            }}
          >
            ${selectedTemplate.hero.primaryCta}
          </button>
        </div>
      </div>
    </div>
  );
}`;
  };

  return (
    <div className="flex-1 flex flex-col min-h-screen bg-white text-neutral-900 select-none font-sans">
      
      {/* DYNAMIC PROGRESS INJECTOR OVERLAY */}
      <AnimatePresence>
        {isCompiling && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-white/95 backdrop-blur-md z-50 flex flex-col items-center justify-center p-6 text-center"
          >
            <div className="max-w-md w-full space-y-6">
              <div className="relative w-16 h-16 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-neutral-100" />
                <div className="absolute inset-0 rounded-full border-4 border-black border-t-transparent animate-spin" />
              </div>
              <div className="space-y-2">
                <h3 className="font-sans font-bold text-sm tracking-wider uppercase text-black">
                  Compiling Code Engine
                </h3>
                <p className="text-xs text-neutral-500 font-mono">
                  {compilationStatus}
                </p>
              </div>
              <div className="w-full bg-neutral-100 h-1.5 rounded-full overflow-hidden border border-neutral-200">
                <motion.div 
                  className="bg-black h-full"
                  initial={{ width: "0%" }}
                  animate={{ width: `${compilationProgress}%` }}
                  transition={{ duration: 0.1 }}
                />
              </div>
              <div className="text-[10px] text-neutral-400 font-mono tracking-widest uppercase">
                {compilationProgress}% Complete
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!selectedTemplate ? (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex-grow flex flex-col"
          >
            {/* 1. CLEAN v0 CENTRAL HERO AREA */}
            <div className="w-full bg-white pt-16 pb-12 px-6 flex flex-col items-center select-none text-center">
              
              {/* Central Title */}
              <h1 className="font-sans text-[36px] sm:text-[44px] font-semibold tracking-tight text-neutral-900 mb-6">
                您想创建什么？
              </h1>

              {/* Central Interactive Prompt Input Box */}
              <div className="w-full max-w-2xl bg-white border border-neutral-250 rounded-[24px] p-3 flex flex-col focus-within:ring-4 focus-within:ring-neutral-100 focus-within:border-neutral-400 transition-all shadow-[0_2px_12px_rgba(0,0,0,0.03)] text-left">
                <textarea
                  rows={2}
                  value={promptInput}
                  onChange={(e) => setPromptInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleGeneratePrompt();
                    }
                  }}
                  placeholder="让 v0 构建..."
                  className="w-full bg-transparent border-0 text-[15px] text-neutral-800 focus:outline-none placeholder-neutral-400 px-3 py-2 resize-none select-text focus:ring-0"
                />

                {/* Inside controls row */}
                <div className="flex items-center justify-between px-2 pt-2 border-t border-neutral-100">
                  {/* Model Selector Pill */}
                  <div className="relative">
                    <button
                      onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
                      className="px-2.5 py-1.5 bg-[#F9F9FB] hover:bg-neutral-50 rounded-lg text-xs font-semibold text-neutral-600 flex items-center gap-1 cursor-pointer border border-neutral-200"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-neutral-500" />
                      <span>{modelDropdown}</span>
                      <ChevronDown className="w-3 h-3 text-neutral-400" />
                    </button>
                    
                    {modelDropdownOpen && (
                      <div className="absolute left-0 bottom-full mb-1 bg-white border border-neutral-200 rounded-xl shadow-xl w-36 py-1 z-40 text-left overflow-hidden">
                        {["v0 Max", "v0 Mini", "v0 Experimental"].map((ver) => (
                          <button
                            key={ver}
                            onClick={() => {
                              setModelDropdown(ver);
                              setModelDropdownOpen(false);
                              logAction(`Model Setting: Changed model to '${ver}'`);
                            }}
                            className="w-full px-3 py-2 text-xs font-medium text-neutral-700 hover:bg-neutral-100 text-left flex items-center justify-between pointer-events-auto"
                          >
                            <span>{ver}</span>
                            {modelDropdown === ver && <Check className="w-3.5 h-3.5 text-black" />}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Right components (voice mic and re-generate buttons) */}
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => {
                        logAction("Triggered voice microphone simulation.");
                        setPromptInput("为百货电器设计一个极致简洁的扫地机器人单品购买页，整体采用浅色侘寂风，配高度负空间");
                      }}
                      className="w-8 h-8 rounded-full bg-black hover:bg-neutral-800 flex items-center justify-center text-white cursor-pointer transition select-none"
                      title="语音输入"
                    >
                      <Mic className="w-4 h-4 text-white" />
                    </button>
                    
                    <button
                      onClick={() => handleGeneratePrompt()}
                      disabled={!promptInput.trim()}
                      className={`px-4 py-1.5 rounded-lg text-xs font-semibold transition flex items-center gap-1 ${
                        promptInput.trim() 
                          ? "bg-neutral-100 text-neutral-800 cursor-pointer hover:bg-neutral-200" 
                          : "bg-neutral-50 text-neutral-300 cursor-not-allowed border border-neutral-150/50"
                      }`}
                    >
                      <span>构建</span>
                      <Send className="w-3 h-3 text-inherit" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Quick Prompt Pills, exactly as screenshot */}
              <div className="mt-4 flex flex-wrap justify-center items-center gap-2">
                {QUICK_PROMPT_PILLS.map((pill, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleGeneratePrompt(pill.prompt)}
                    className="px-3 py-1.5 bg-white hover:bg-neutral-50 rounded-full text-xs font-medium text-neutral-600 transition cursor-pointer border border-neutral-200 flex items-center gap-1.5"
                  >
                    <span>{pill.icon}</span>
                    <span>{pill.text}</span>
                  </button>
                ))}
                
                <button 
                  onClick={() => {
                    logAction("Storefront: Randomly initialized prompt variable layout.");
                    const randomPrompt = QUICK_PROMPT_PILLS[Math.floor(Math.random() * QUICK_PROMPT_PILLS.length)].prompt;
                    setPromptInput(randomPrompt);
                  }}
                  className="w-7 h-7 bg-white hover:bg-neutral-50 rounded-full border border-neutral-200 flex items-center justify-center transition cursor-pointer"
                  title="随机美学主张"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-neutral-500" />
                </button>
              </div>

            </div>

            {/* 2. MAIN TEMPLATE STOREFRONT LIST */}
            <div className="max-w-7xl mx-auto w-full px-6 py-12 space-y-10 flex-grow text-left">
              
              {/* Filtering row header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-neutral-200 pb-5">
                <div className="space-y-1">
                </div>

                {/* Tab layout matching the white UI mockup from v0 */}
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {CAT_TABS.map((tab) => {
                      const tabIcons: Record<string, string> = {
                        "All": "🗺️",
                        "品牌官网": "🏛️",
                        "服装公司": "🧥",
                        "百货电器": "📺",
                        "餐馆食品": "🍣",
                        "批发系统": "📦",
                        "微商网购": "🛍️",
                        "其他": "✨"
                      };
                      const icon = tabIcons[tab] || "📄";
                      return (
                        <button
                          key={tab}
                          onClick={() => {
                            setActiveTab(tab);
                            logAction(`Storefront: Changed active filter to '${tab}'`);
                          }}
                          className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition duration-200 cursor-pointer flex items-center gap-1.5 ${
                            activeTab === tab
                              ? "bg-[#111] text-white border-black shadow-sm"
                              : "bg-white text-neutral-500 border-neutral-200 hover:border-neutral-300 hover:text-black"
                          }`}
                        >
                          <span>{icon}</span>
                          <span>{tab}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* High fidelity dynamic layout importer file input */}
                  <label className="px-3.5 py-1.5 text-xs font-semibold rounded-full font-sans transition cursor-pointer whitespace-nowrap bg-white hover:bg-neutral-50 text-neutral-600 flex items-center gap-1.5 border border-neutral-200 select-none">
                    <Upload className="w-3.5 h-3.5 text-neutral-500" />
                    <span>Import JSON</span>
                    <input 
                      type="file" 
                      accept=".json" 
                      className="hidden" 
                      onChange={handleUploadTemplateAssets} 
                    />
                  </label>

                  {/* Elegant Embedded Sort By dropdown matching categories */}
                  <div className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-full font-sans transition bg-white text-neutral-600 border border-neutral-200 select-none cursor-pointer hover:bg-neutral-50">
                    <span className="text-neutral-400 uppercase tracking-widest text-[9px] font-mono">Sort:</span>
                    <select
                      value={selectedSort}
                      onChange={(e) => {
                        setSelectedSort(e.target.value as any);
                        logAction(`Sorter: Changed list sorting to ${e.target.value}`);
                      }}
                      className="text-xs text-neutral-600 bg-transparent border-none cursor-pointer focus:outline-none font-semibold p-0"
                    >
                      <option value="Popular">Most Popular</option>
                      <option value="Newest">New Editions</option>
                      <option value="Name">Name A-Z</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Template high fidelity cards grid */}
              {filteredTemplates.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredTemplates.map((item) => (
                    <motion.div
                      key={item.id}
                      onClick={() => handleOpenPreview(item)}
                      whileHover={{ 
                        y: -8,
                        boxShadow: "0 20px 35px rgba(0, 0, 0, 0.05)",
                        borderColor: "rgba(0,0,0,0.15)"
                      }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      className="bg-white border border-neutral-200/60 rounded-3xl group cursor-pointer overflow-hidden flex flex-col justify-between relative shadow-sm"
                    >
                      {/* Interactive Visual lookbook Image block */}
                      <div className="relative aspect-[1.5/1] w-full overflow-hidden bg-neutral-50 border-b border-neutral-100">
                        <img
                          src={item.coverImage}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-102"
                        />
                        
                        {/* Interactive floating badges */}
                        <div className="absolute top-4 left-4">
                          <span className="text-[9px] font-mono tracking-widest uppercase bg-black text-white px-2.5 py-0.5 rounded-full font-bold">
                            {item.badge}
                          </span>
                        </div>
                        
                        <div className="absolute top-4 right-4 animate-fade-in group-hover:opacity-0 duration-300">
                          <span className="text-[9px] font-mono uppercase bg-white/95 text-neutral-800 px-2 py-0.5 rounded-full font-bold border border-neutral-200">
                            {item.category}
                          </span>
                        </div>

                        {/* Elegant hover overlay with "Quick View" trigger */}
                        <div className="absolute inset-0 bg-neutral-900/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setQuickViewId(item.id);
                              logAction(`Storefront: Activated real-time Quick-View overlay for template '${item.title}'`);
                            }}
                            className="px-4 py-2 bg-white hover:bg-neutral-50 text-black text-[10px] font-mono tracking-widest font-extrabold uppercase rounded-xl shadow-lg flex items-center gap-1.5 transition duration-200 active:scale-95 cursor-pointer border border-neutral-200"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Quick View</span>
                          </button>
                        </div>
                      </div>

                      {/* Simplified Inline Quick View Modal Covering Card */}
                      <AnimatePresence>
                        {quickViewId === item.id && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.2, ease: "easeOut" }}
                            onClick={(e) => e.stopPropagation()}
                            className="absolute inset-0 z-20 p-5 flex flex-col justify-between select-none"
                            style={{ backgroundColor: item.bgColor, color: item.textColor }}
                          >
                            {/* Header */}
                            <div className="flex items-start justify-between border-b pb-2" style={{ borderColor: `${item.textColor}24` }}>
                              <div className="flex items-center gap-2.5">
                                <div 
                                  className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[11px] tracking-tight shrink-0 border"
                                  style={{ backgroundColor: item.textColor, color: item.bgColor, borderColor: `${item.textColor}33` }}
                                >
                                  {item.initial}
                                </div>
                                <div className="text-left">
                                  <h5 className="text-[11px] font-sans font-bold uppercase tracking-wider line-clamp-1 h-[14px]">
                                    {item.title}
                                  </h5>
                                  <span className="text-[8px] font-mono tracking-widest opacity-60 block mt-0.5 uppercase">
                                    Aesthetic Blueprint
                                  </span>
                                </div>
                              </div>
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setQuickViewId(null);
                                }}
                                className="w-5 h-5 rounded-full flex items-center justify-center border hover:opacity-75 transition duration-150 cursor-pointer"
                                style={{ borderColor: `${item.textColor}33`, color: item.textColor }}
                              >
                                <span className="text-[14px] leading-none select-none">×</span>
                              </button>
                            </div>

                            {/* Middle contents: Typography & Color swatches */}
                            <div className="grid grid-cols-2 gap-4 py-3 my-auto">
                              {/* Left Column: Typography Scale */}
                              <div className="space-y-3.5 text-left border-r pr-3" style={{ borderColor: `${item.textColor}1A` }}>
                                <div>
                                  <span className="text-[8px] font-mono uppercase tracking-wider block opacity-70 mb-1">
                                    Display Scale
                                  </span>
                                  <div className="space-y-1">
                                    <p className={`${item.fontDisplay} text-base md:text-lg font-black tracking-tight leading-tight uppercase`}>
                                      Abc 123
                                    </p>
                                    <span className="text-[8px] font-mono opacity-50 block">
                                      {item.fontDisplay === "font-mono" ? "JetBrains Mono" : item.fontDisplay === "font-serif" ? "Playfair Serif" : "Outfit Display"}
                                    </span>
                                  </div>
                                </div>

                                <div>
                                  <span className="text-[8px] font-mono uppercase tracking-wider block opacity-70 mb-1">
                                    Text Balance
                                  </span>
                                  <p className="font-mono text-[9px] font-medium leading-relaxed opacity-90 line-clamp-2">
                                    The restraint of heavy architectural shapes is embedded.
                                  </p>
                                </div>
                              </div>

                              {/* Right Column: Colors & Swatches */}
                              <div className="space-y-4 text-left">
                                <div className="space-y-2">
                                  <span className="text-[8px] font-mono uppercase tracking-wider block opacity-70">
                                    Selected Palette
                                  </span>
                                  
                                  <div className="flex items-center gap-2">
                                    {/* Swatch 1: Bg */}
                                    <div className="flex flex-col items-center">
                                      <div 
                                        className="w-5.5 h-5.5 rounded-full border border-current shadow-sm"
                                        style={{ backgroundColor: item.bgColor }}
                                        title={`Backdrop Color: ${item.bgColor}`}
                                      />
                                      <span className="text-[7.5px] font-mono opacity-65 mt-1">{item.bgColor}</span>
                                    </div>

                                    {/* Swatch 2: Text */}
                                    <div className="flex flex-col items-center">
                                      <div 
                                        className="w-5.5 h-5.5 rounded-full border border-current shadow-sm"
                                        style={{ backgroundColor: item.textColor }}
                                        title={`Ink Color: ${item.textColor}`}
                                      />
                                      <span className="text-[7.5px] font-mono opacity-65 mt-1">{item.textColor}</span>
                                    </div>

                                    {/* Swatch 3: Accent */}
                                    <div className="flex flex-col items-center">
                                      <div 
                                        className="w-5.5 h-5.5 rounded-full border border-current shadow-sm"
                                        style={{ backgroundColor: item.accentColor }}
                                        title={`Accent Highlight: ${item.accentColor}`}
                                      />
                                      <span className="text-[7.5px] font-mono opacity-65 mt-1">{item.accentColor}</span>
                                    </div>
                                  </div>
                                </div>

                                <div className="pt-2 border-t border-current/[0.08] space-y-0.5">
                                  <span className="text-[8px] font-mono uppercase tracking-wider block opacity-70">
                                    Aesthetic Law
                                  </span>
                                  <span className="text-[9.5px] font-bold tracking-wide uppercase line-clamp-1 block">
                                    {item.brandStyle.split(" ")[0]} Decent Ratio
                                  </span>
                                </div>
                              </div>
                            </div>

                            {/* Bottom CTA block */}
                            <div className="flex items-center gap-2 pt-2 border-t" style={{ borderColor: `${item.textColor}24` }}>
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setQuickViewId(null);
                                  handleOpenPreview(item);
                                }}
                                className="flex-1 py-2 rounded-xl text-[10px] font-bold tracking-[0.1em] transition duration-200 uppercase flex items-center justify-center gap-1 cursor-pointer border hover:opacity-90 active:scale-98"
                                style={{ backgroundColor: item.textColor, color: item.bgColor, borderColor: item.textColor }}
                              >
                                <Sparkles className="w-3 h-3 text-inherit" />
                                <span>Customize</span>
                              </button>

                              {onEditInV0 && (
                                <button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setQuickViewId(null);
                                    onEditInV0(item);
                                  }}
                                  className="flex-1 py-2 rounded-xl text-[10px] font-extrabold tracking-[0.1em] transition duration-200 uppercase flex items-center justify-center gap-1 cursor-pointer border border-amber-500 hover:opacity-95 active:scale-98"
                                  style={{ backgroundColor: "#F59E0B", color: "#000000" }}
                                >
                                  <Sparkles className="w-3 h-3 text-current fill-current animate-pulse" />
                                  <span>Edit V0</span>
                                </button>
                              )}
                              
                              <button
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setQuickViewId(null);
                                }}
                                className="px-3 py-2 rounded-xl text-[10px] font-mono border hover:opacity-85 active:scale-98 transition duration-200 cursor-pointer"
                                style={{ borderColor: `${item.textColor}33` }}
                              >
                                Back
                              </button>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Info & Metrics panel matching v0 metadata */}
                      <div className="p-5 space-y-3">
                        <div className="space-y-1">
                          <h4 className="font-sans font-bold text-sm text-neutral-900 group-hover:text-black transition uppercase tracking-wider truncate">
                            {item.title}
                          </h4>
                          <p className="text-[11px] text-neutral-500 font-sans tracking-wide truncate">
                            {item.brandStyle}
                          </p>
                        </div>

                        {/* Interactive Taxonomy & Genome trigger row */}
                        <div className="flex items-center justify-between gap-1 bg-neutral-50 p-2.5 rounded-xl transition duration-300 group-hover:bg-neutral-100/50 border border-neutral-100">
                          <div className="flex gap-1 select-none">
                            <span className="text-[7.5px] font-mono uppercase bg-white text-neutral-500 border border-neutral-200/40 px-1.5 py-0.5 rounded">
                              Style: {resolveTemplateGenome(item).stylePreset}
                            </span>
                            <span className="text-[7.5px] font-mono uppercase bg-white text-neutral-500 border border-neutral-200/40 px-1.5 py-0.5 rounded">
                              Mood: {resolveTemplateGenome(item).moodPreset}
                            </span>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setGenomeDetailTarget(item);
                              logAction(`Storefront: Opened Brand Genome Sheet for '${item.title}'`);
                            }}
                            className="text-[8.5px] font-mono font-extrabold uppercase tracking-wider text-black flex items-center gap-0.5 hover:opacity-85 transition duration-150 cursor-pointer bg-white px-2 py-0.5 border border-neutral-200 rounded shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                          >
                            <span>🧬 Genome</span>
                          </button>
                        </div>

                        {/* Designer avatar meta bar */}
                        <div className="flex items-center justify-between pt-2.5 border-t border-neutral-100 text-neutral-500 font-sans">
                          {/* Designer Identity */}
                          <div className="flex items-center gap-2">
                            <img 
                              src={item.avatar} 
                              alt={item.author} 
                              className="w-5 h-5 rounded-full object-cover border border-neutral-200"
                            />
                            <span className="text-[11px] text-neutral-700 font-semibold">{item.author}</span>
                          </div>

                          {/* Stat count icons identical to v0 visual indicators */}
                          <div className="flex items-center gap-3 text-neutral-400 text-xs">
                            <div className="flex items-center gap-1" title="Views">
                              <Eye className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-mono font-medium">{item.views}</span>
                            </div>
                            
                            <button
                              onClick={(e) => handleToggleFavorite(item.id, e)}
                              className="flex items-center gap-1 focus:outline-none hover:text-red-500 transition cursor-pointer"
                              title="Favorites"
                            >
                              <Heart className={`w-3.5 h-3.5 ${favorites.includes(item.id) ? "fill-red-500 text-red-500" : ""}`} />
                              <span className="text-[10px] font-mono font-medium">
                                {favorites.includes(item.id) ? parseInt(item.likes) + 1 : item.likes}
                              </span>
                            </button>
                          </div>
                        </div>

                      </div>

                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-16 text-center space-y-4 max-w-lg mx-auto">
                  <span className="text-4xl block opacity-30">📁</span>
                  <h4 className="font-sans font-bold text-neutral-800">No Projects Found</h4>
                  <p className="text-xs text-neutral-500 leading-relaxed max-w-sm mx-auto">
                    Try adjusting your search criteria, clearing search text inputs, or switching category headers to explore creative assets.
                  </p>
                  <div>
                    <button
                      onClick={() => {
                        setActiveTab("All");
                        setSearchQuery("");
                      }}
                      className="px-4 py-2 bg-black text-white rounded-lg text-xs font-bold uppercase transition hover:bg-neutral-800 cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                </div>
              )}

            </div>

          </motion.div>
        ) : (
          
          /* 3. COUTURE SIDE-BY-SIDE SANDBOX CUSTOMIZER (FULL-SCREEN REACT MODAL OVERLAY) */
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-neutral-950/65 backdrop-blur-md z-50 flex items-center justify-center p-0 md:p-6"
          >
            <motion.div
              initial={{ y: "20%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "20%", opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 220 }}
              className="bg-[#FAF9F6] w-full h-full md:rounded-3xl shadow-2xl flex flex-col overflow-hidden max-w-[96vw] md:max-h-[92vh] border border-neutral-200"
            >
            
            {/* Context/Control Header inside the editor */}
            <div className="bg-white border-b border-neutral-200 px-6 py-4 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sticky top-0 z-30 shadow-[0_1px_3px_rgba(0,0,0,0.02)]">
              
              <div className="flex items-center gap-4">
                <button
                  onClick={() => {
                    setSelectedTemplate(null);
                    logAction("Storefront: Exited workspace sandbox back to catalog overview.");
                  }}
                  className="p-2 border border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50 text-neutral-850 rounded-xl transition cursor-pointer bg-white"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] font-mono uppercase bg-neutral-100 border border-neutral-200 text-neutral-600 px-2 py-0.5 rounded-full font-bold">
                      {selectedTemplate.category}
                    </span>
                    <span className="text-[10px] text-neutral-400 font-mono">By {selectedTemplate.author}</span>
                  </div>
                  <h3 className="font-sans font-extrabold text-base text-neutral-900 uppercase">
                    {selectedTemplate.title} — WORKSPACE
                  </h3>
                </div>
              </div>

              {/* Viewports layout controls */}
              <div className="flex flex-wrap items-center gap-3 font-mono text-[10px]">
                
                {/* View/Code Tabs Toggle */}
                <div className="flex bg-neutral-100 p-0.5 rounded-xl border border-neutral-200">
                  <button
                    onClick={() => {
                      setPreviewTab("ui");
                      logAction("Sandbox: Swapped view panel to lookbook frame UI.");
                    }}
                    className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-bold ${
                      previewTab === "ui" 
                        ? "bg-white text-black shadow-sm" 
                        : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    <Layout className="w-3.5 h-3.5" />
                    <span>PREVIEW UI</span>
                  </button>
                  <button
                    onClick={() => {
                      setPreviewTab("code");
                      logAction("Sandbox: Swapped view panel to standalone React source code.");
                    }}
                    className={`px-3.5 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-bold ${
                      previewTab === "code" 
                        ? "bg-white text-black shadow-sm" 
                        : "text-neutral-500 hover:text-neutral-800"
                    }`}
                  >
                    <Code className="w-3.5 h-3.5" />
                    <span>SOURCE CODE</span>
                  </button>
                </div>

                {/* Viewport Resizer widget */}
                {previewTab === "ui" && (
                  <div className="flex bg-neutral-100 p-0.5 rounded-xl border border-neutral-200">
                    {[
                      { id: "desktop", label: "DESKTOP", icon: <Monitor className="w-3.5 h-3.5" /> },
                      { id: "tablet", label: "TABLET", icon: <Tablet className="w-3.5 h-3.5" /> },
                      { id: "mobile", label: "MOBILE", icon: <Smartphone className="w-3.5 h-3.5" /> }
                    ].map((dev) => (
                      <button
                        key={dev.id}
                        onClick={() => {
                          setPreviewDevice(dev.id as any);
                          logAction(`Viewport Scale: Swapped simulator grid width limit to '${dev.id}'`);
                        }}
                        className={`px-3 py-1.5 rounded-lg cursor-pointer transition flex items-center gap-1.5 font-black uppercase tracking-wider ${
                          previewDevice === dev.id 
                            ? "bg-white text-black shadow-sm" 
                            : "text-neutral-500 hover:text-neutral-800"
                        }`}
                        title={`Preview in ${dev.label}`}
                      >
                        {dev.icon}
                        <span className="hidden sm:inline">{dev.label}</span>
                      </button>
                    ))}
                  </div>
                )}

              </div>

            </div>

            {/* Split canvas grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 items-start flex-1 min-h-[580px]">
              
              {/* Left Column: Configurator & Chat Modify Sidebar */}
              <div className="lg:col-span-4 space-y-5 bg-white border border-neutral-200 p-6 rounded-2xl shadow-sm text-left">
                
                {/* Active Parameters Controls Accordion */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-neutral-100">
                    <span className="font-sans font-bold text-xs uppercase text-neutral-900 tracking-wider">
                      Atelier Variables Customizer
                    </span>
                    <Sliders className="w-3.5 h-3.5 text-neutral-400" />
                  </div>

                  {/* Custom Title Input */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Bespoke Title:</label>
                    <input
                      type="text"
                      value={customTitle}
                      onChange={(e) => {
                        setCustomTitle(e.target.value);
                        logAction(`Sandbox Customization: Changed brand title parameter dynamically.`);
                      }}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 font-sans select-text"
                    />
                  </div>

                  {/* Custom Slogan Input */}
                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Brand Slogan:</label>
                    <input
                      type="text"
                      value={customSlogan}
                      onChange={(e) => {
                        setCustomSlogan(e.target.value);
                        logAction(`Sandbox Customization: Changed brand slogan parameter dynamically.`);
                      }}
                      className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 font-sans select-text"
                    />
                  </div>

                  {/* Row of custom details */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Monogram / Signature */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Aesthetic Mark:</label>
                      <input
                        type="text"
                        value={monogramText}
                        onChange={(e) => {
                          setMonogramText(e.target.value.toUpperCase());
                          logAction(`Sandbox Customization: Changed signature monogram mark dynamically.`);
                        }}
                        maxLength={5}
                        className="w-full bg-neutral-50 border border-neutral-200 rounded-lg px-3 py-2 text-xs text-neutral-900 focus:outline-none focus:border-neutral-400 uppercase font-mono tracking-widest select-text"
                      />
                    </div>

                    {/* Accent Color picker */}
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-neutral-600 uppercase font-sans">Atmosphere Tint:</label>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="color"
                          value={customAccent || selectedTemplate.accentColor}
                          onChange={(e) => {
                            setCustomAccent(e.target.value);
                            logAction(`Atmosphere: Set primary hex color value to ${e.target.value}`);
                          }}
                          className="w-8 h-8 rounded-lg cursor-pointer bg-transparent border-none shrink-0"
                        />
                        <span className="text-[10px] font-mono text-neutral-500 uppercase">
                          {customAccent || selectedTemplate.accentColor}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Scale adjustment slider */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-neutral-600 uppercase block font-sans">Layout Proportion Dynamics:</span>
                    <div className="flex bg-neutral-100 p-1 rounded-lg border border-neutral-200 text-[10px] font-sans">
                      {[
                        { id: "condensed", label: "Condensed (-10%)" },
                        { id: "default", label: "Default Ratio" },
                        { id: "oversized", label: "Editorial Wide (+15%)" }
                      ].map((sc) => (
                        <button
                          key={sc.id}
                          onClick={() => {
                            setCustomScale(sc.id as any);
                            logAction(`Proportions Setting: Swapped scale focus to ${sc.id}`);
                          }}
                          className={`flex-1 py-1.5 rounded-md cursor-pointer text-center font-bold transition ${
                            customScale === sc.id 
                              ? "bg-white text-black shadow-sm" 
                              : "text-neutral-500 hover:text-black"
                          }`}
                        >
                          {sc.label}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Simulated AI dynamic modifier prompt feed - v0.app style */}
                <div className="pt-4 border-t border-neutral-150 space-y-3.5">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-neutral-850" />
                    <span className="font-sans font-bold text-xs uppercase text-neutral-900 tracking-wider">
                      v0 Real-Time AI Generation Agent
                    </span>
                  </div>

                  {/* Scrollable instructions feed dialogue box representing simulated compilation logs */}
                  <div className="bg-neutral-50 rounded-xl p-3 border border-neutral-200 font-sans text-xs space-y-2 max-h-40 overflow-y-auto select-text">
                    {editorHistory.map((item, idx) => (
                      <div 
                        key={idx} 
                        className={`p-2 rounded-lg leading-relaxed ${
                          item.sender === "v0" 
                            ? "bg-white text-neutral-700 italic border border-neutral-150" 
                            : "bg-black text-white font-medium ml-4"
                        }`}
                      >
                        <span className="font-bold font-mono text-[9px] uppercase tracking-wider block opacity-75 mb-0.5">
                          {item.sender === "v0" ? "✦ Assistant" : "👤 User Instruction"}
                        </span>
                        {item.text}
                      </div>
                    ))}
                  </div>

                  {/* Text typing field for compiling prompts */}
                  <div className="flex items-center gap-2 bg-neutral-50 rounded-xl p-1.5 border border-neutral-200">
                    <input
                      type="text"
                      value={aiEditorPrompt}
                      onChange={(e) => setAiEditorPrompt(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleExecuteAIEditorPrompt();
                        }
                      }}
                      placeholder="Prompt AI designer to alter layout details..."
                      className="flex-grow bg-transparent border-0 text-xs text-neutral-900 focus:outline-none placeholder-neutral-400 px-3 py-2 select-text"
                    />
                    <button
                      onClick={handleExecuteAIEditorPrompt}
                      disabled={!aiEditorPrompt.trim()}
                      className={`p-2 rounded-lg transition ${
                        aiEditorPrompt.trim() 
                          ? "bg-black text-white cursor-pointer hover:bg-neutral-800" 
                          : "bg-neutral-200 text-neutral-300 cursor-not-allowed"
                      }`}
                    >
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Primary boutique controls */}
                <div className="space-y-2 pt-4 border-t border-neutral-150 font-sans">
                  {onEditInV0 && (
                    <button
                      onClick={() => {
                        onEditInV0(selectedTemplate!);
                        setSelectedTemplate(null);
                      }}
                      className="w-full py-3 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-black text-xs font-black tracking-[0.2em] rounded-xl cursor-pointer text-center flex items-center justify-center gap-1.5 transition uppercase shadow-md active:scale-98"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-black fill-black animate-pulse" />
                      <span>Edit in V0 AI Editor</span>
                    </button>
                  )}

                  <button
                    onClick={handleUseTemplate}
                    className="w-full py-3 bg-black text-white text-xs font-bold tracking-[0.2em] rounded-xl cursor-pointer text-center block transition hover:bg-neutral-800 uppercase shadow-md"
                  >
                    DEPLOY THIS DESIGN
                  </button>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleDownloadTemplateAssets}
                      className="py-2.5 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 rounded-xl text-neutral-800 text-[10px] font-bold tracking-[0.12em] flex items-center justify-center gap-1.5 cursor-pointer transition uppercase"
                    >
                      <Download className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                      <span>Download JSON</span>
                    </button>
                    <label className="py-2.5 bg-neutral-100 hover:bg-neutral-200 border border-neutral-300 rounded-xl text-neutral-800 text-[10px] font-bold tracking-[0.12em] flex items-center justify-center gap-1.5 cursor-pointer transition uppercase text-center select-none">
                      <Upload className="w-3.5 h-3.5 text-neutral-600 shrink-0" />
                      <span>Upload JSON</span>
                      <input 
                        type="file" 
                        accept=".json" 
                        className="hidden" 
                        onChange={handleUploadTemplateAssets} 
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={handleSaveCustomization}
                      className={`py-2.5 rounded-lg text-[11px] font-bold tracking-[0.1em] border flex items-center justify-center gap-1.5 cursor-pointer uppercase transition ${
                        isSaved ? "bg-emerald-50 text-emerald-600 border-emerald-200" : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400"
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          ARCHIVED
                        </>
                      ) : (
                        <>
                          <Save className="w-3.5 h-3.5 text-neutral-500" />
                          Save Config
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        logAction("Sandbox: Refreshed simulator variable state.");
                        handleOpenPreview(selectedTemplate);
                        addEditorSystemAlert("Reverted active design back to template default variables.");
                      }}
                      className="py-2.5 bg-white border border-neutral-200 hover:border-neutral-400 rounded-lg text-[11px] font-bold tracking-[0.1em] text-neutral-700 flex items-center justify-center gap-1.5 cursor-pointer transition uppercase"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-neutral-400" />
                      Restore
                    </button>
                  </div>
                </div>

              </div>

              {/* Right Column: Dynamic Lookbook Live Frame OR Code panel */}
              <div className="lg:col-span-8 flex flex-col items-center">
                
                {previewTab === "ui" ? (
                  
                  /* RESPONSIVE ATELIER PREVIEW SHELL */
                  <div 
                    className={`bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-[0_16px_48px_rgba(0,0,0,0.04)] transition-all duration-300 relative ${
                      previewDevice === "desktop" 
                        ? "w-full min-h-[580px]" 
                        : previewDevice === "tablet" 
                        ? "w-[580px] min-h-[540px]" 
                        : "w-[330px] min-h-[510px]"
                    }`}
                  >
                    
                    {/* Simulated Browser Access Toolbar Stripe */}
                    <div className="bg-neutral-50 px-4 py-2.5 border-b border-neutral-150 flex items-center justify-between select-none text-[10px] font-mono text-neutral-500 uppercase">
                      <div className="flex items-center gap-2.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-neutral-200 border border-neutral-200 block" />
                        <img 
                          src="/src/assets/images/luxury_brand_logo_1779583064929.png" 
                          alt="Brand Logo" 
                          referrerPolicy="no-referrer"
                          className="w-4 h-4 rounded border border-neutral-300"
                        />
                        <span className="text-neutral-600 font-bold">{customTitle || selectedTemplate?.title || "ATELIER"} — LIVE PREVIEW</span>
                      </div>
                      
                      {/* Nav anchors through interactive lookbook details */}
                      <div className="hidden md:flex items-center gap-2.5 text-[9.5px]">
                        {["hero", "products", "story", "footer"].map((section) => (
                          <button
                            key={section}
                            onClick={() => {
                              setActivePreviewSection(section as any);
                              logAction(`Atelier Navigation: Clicked anchor jump to section '${section}'`);
                            }}
                            className={`px-2 py-0.5 rounded transition uppercase ${
                              activePreviewSection === section
                                ? "bg-black text-white"
                                : "text-neutral-400 hover:text-black"
                            }`}
                          >
                            {section}
                          </button>
                        ))}
                      </div>

                      <div className="bg-[#FAF9F5] border border-neutral-200 text-neutral-700 font-bold px-2 py-0.5 rounded-md text-[9px] tracking-wide">
                        {previewDevice.toUpperCase()}
                      </div>
                    </div>

                    {/* INTERACTIVE COMPRESSED IFRAME EMULATION PANEL */}
                    <div 
                      className="p-8 md:p-14 text-left relative transition-all duration-300 flex flex-col justify-center min-h-[440px] font-sans overflow-y-auto"
                      style={{
                        backgroundColor: selectedTemplate.bgColor,
                        color: selectedTemplate.textColor,
                      }}
                    >
                      <AnimatePresence mode="wait">
                        {activePreviewSection === "hero" && (
                          <motion.div 
                            key="hero"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 max-w-xl mx-auto w-full"
                          >
                            <span 
                              className="font-mono tracking-[0.25em] block uppercase opacity-75 font-bold"
                              style={{ 
                                fontSize: customScale === "oversized" ? "10px" : customScale === "condensed" ? "8px" : "9px",
                              }}
                            >
                              / {monogramText || selectedTemplate.initial} — {customSlogan || selectedTemplate.hero.slogan}
                            </span>
                            
                            <h2 
                              className={`leading-none font-light tracking-[0.05em] text-inherit uppercase ${selectedTemplate.fontDisplay}`}
                              style={{
                                fontSize: customScale === "oversized" ? "3.2rem" : customScale === "condensed" ? "2rem" : "2.5rem",
                              }}
                            >
                              {customTitle || selectedTemplate.hero.title}
                            </h2>
                            
                            <p className="text-xs font-light leading-relaxed opacity-85">
                              {selectedTemplate.hero.subtext}
                            </p>

                            <blockquote className="border-l border-neutral-300 pl-4 py-0.5 italic text-xs opacity-75">
                              {selectedTemplate.hero.quote}
                            </blockquote>

                            <div className="pt-2">
                              {/* Apply custom atmospheric color parameters to button layout attributes */}
                              <button 
                                className="px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer transition-all duration-350 shadow-sm"
                                style={{
                                  border: `1px solid ${selectedTemplate.textColor}`,
                                  backgroundColor: selectedTemplate.textColor,
                                  color: selectedTemplate.bgColor
                                }}
                              >
                                {selectedTemplate.hero.primaryCta}
                              </button>
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "products" && (
                          <motion.div 
                            key="products"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 w-full"
                          >
                            <span className="font-mono text-[9px] tracking-[0.2em] block uppercase opacity-85 border-b border-current/15 pb-2 font-bold">
                              / SELECTED ARCHIVAL INVENTORY PIECES
                            </span>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                              {selectedTemplate.products.map((p) => (
                                <div 
                                  key={p.id} 
                                  className="border p-5 flex flex-col justify-between space-y-4 bg-current/[0.01]"
                                  style={{ borderColor: `${selectedTemplate.textColor}1A` }}
                                >
                                  <div className="space-y-1.5 flex-grow">
                                    <span className="font-mono text-[8px] opacity-70 block tracking-wider">{p.refCode}</span>
                                    <h4 className="font-sans font-bold text-xs uppercase text-inherit tracking-widest">{p.title}</h4>
                                    <p className="text-[10.5px] font-light leading-relaxed opacity-80">{p.description}</p>
                                    
                                    <AestheticProductMedia product={p} textColor={selectedTemplate.textColor} />
                                  </div>

                                  <div 
                                    className="flex justify-between items-center font-mono text-[9.5px] uppercase pt-2 border-t"
                                    style={{ borderTopColor: `${selectedTemplate.textColor}1A` }}
                                  >
                                    <span className="font-bold text-xs">{p.price}</span>
                                    <span className="opacity-70 bg-current/5 px-2 py-0.5 text-[8.5px] rounded border border-current/10">
                                      {p.tag}
                                    </span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "story" && (
                          <motion.div 
                            key="story"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-6 max-w-xl mx-auto w-full"
                          >
                            <span className="font-mono text-[9px] tracking-[0.2em] block uppercase opacity-80 border-b border-current/15 pb-2 font-bold">
                              / BRAND PHILOSOPHY & DNA CONCEPT
                            </span>

                            <div className="space-y-5">
                              <div>
                                <span className="font-mono text-[8.5px] uppercase opacity-60 block">Design Philosophy:</span>
                                <h4 className="font-sans font-bold text-xs uppercase text-inherit tracking-widest">{selectedTemplate.story.concept}</h4>
                              </div>

                              <p className="text-[11px] font-light leading-relaxed opacity-85">
                                {selectedTemplate.story.details}
                              </p>

                              <p className="text-[11px] font-light leading-relaxed opacity-85 italic">
                                <strong>Sensory Triggers:</strong> {selectedTemplate.story.trigger}
                              </p>

                              <div className="text-right pt-2 font-mono text-[10px] tracking-widest opacity-70">
                                {selectedTemplate.story.heritage}
                              </div>
                            </div>
                          </motion.div>
                        )}

                        {activePreviewSection === "footer" && (
                          <motion.div 
                            key="footer"
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-8 w-full border-t border-current/15 pt-6"
                          >
                            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                              <div className="space-y-1">
                                <span className="font-sans font-extrabold text-[#111111] text-xs uppercase block tracking-wider">
                                  {customTitle || selectedTemplate.title}
                                </span>
                                <p className="text-[10.5px] font-light opacity-80 max-w-sm">{selectedTemplate.footer.tagline}</p>
                              </div>

                              <div className="space-y-1 font-mono text-right text-[10px]">
                                <span className="block opacity-70">{selectedTemplate.footer.coordinates}</span>
                                <span className="block text-[8.5px] opacity-65">{selectedTemplate.footer.copyright}</span>
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Sticky navigation helper row at the base of the iframe */}
                    <div className="absolute bottom-0 inset-x-0 p-3 bg-white border-t border-neutral-150 flex justify-between items-center text-[10px] text-neutral-400 font-sans z-10">
                      <span>Live Sandbox compiling output active</span>
                      <div className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 block animate-pulse" />
                        <span className="text-neutral-600 font-mono text-[9px] uppercase font-bold">Ready</span>
                      </div>
                    </div>

                  </div>
                ) : (
                  
                  /* RAW STANDALONE CODE BLOCK VIEWER */
                  <div className="w-full bg-[#1e1e1e] border border-neutral-800 rounded-2xl overflow-hidden shadow-xl text-left font-mono">
                    
                    {/* Console header bar */}
                    <div className="bg-[#151515] px-4 py-3 border-b border-neutral-800 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <FileText className="w-4 h-4 text-neutral-400" />
                        <span className="text-neutral-300 text-xs font-bold leading-none">InteractiveAtelier.tsx</span>
                      </div>

                      <button
                        onClick={handleCopyCode}
                        className="px-3 py-1.5 bg-[#2a2a2a] hover:bg-[#383838] rounded-lg text-[10px] text-zinc-300 hover:text-white transition cursor-pointer flex items-center gap-1 border border-neutral-700 font-bold"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>COPY CODE</span>
                      </button>
                    </div>

                    {/* Preformatted highlight representation block */}
                    <pre className="p-6 text-xs text-neutral-300 overflow-x-auto leading-relaxed max-h-[500px] select-text">
                      <code>{getMockCodeString()}</code>
                    </pre>

                    {/* base info labels */}
                    <div className="bg-[#151515] px-4 py-2 border-t border-neutral-850 text-[10px] text-neutral-500 text-right">
                      Format: React Functional Component • Total size: ~1.4KB
                    </div>

                  </div>
                )}

              </div>

            </div>

          </motion.div>
        </motion.div>
        )}
      </AnimatePresence>

      {/* 🧬 BRAND GENOME LUXURY DRAWER SHEET OVERLAY */}
      <AnimatePresence>
        {genomeDetailTarget && (() => {
          const gene = resolveTemplateGenome(genomeDetailTarget);
          return (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-neutral-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 select-none"
              onClick={() => setGenomeDetailTarget(null)}
            >
              <motion.div
                initial={{ opacity: 0, y: 30, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 30, scale: 0.98 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-white border border-neutral-200 rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto scrollbar shadow-2xl flex flex-col text-left"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className="p-10 border-b border-neutral-100 flex justify-between items-start bg-neutral-50/50">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono tracking-widest text-[#B59F82] uppercase font-bold block">
                      🧬 ARCHITECTURAL BRAND GENOME PROFILE
                    </span>
                    <h3 className="font-sans font-black text-xl text-neutral-900 uppercase tracking-tight">
                      {genomeDetailTarget.title}
                    </h3>
                    <p className="text-[11px] text-neutral-500 font-sans font-light">
                      Curated style taxonomy, design philosophy curves, and interaction dynamics definition.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      logAction(`Storefront: Dismissed Brand Genome interactive overlay.`);
                      setGenomeDetailTarget(null);
                    }}
                    className="w-10 h-10 rounded-full border border-neutral-200 flex items-center justify-center text-neutral-400 hover:text-black hover:border-neutral-400 transition cursor-pointer text-xl leading-none"
                  >
                    ×
                  </button>
                </div>

                {/* Modal Content */}
                <div className="p-8 space-y-6 flex-1 overflow-y-auto">
                  
                  {/* Row 1: Taxonomy & Brand Archetype */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-neutral-50 p-4 border border-neutral-200/60 rounded-2xl space-y-2">
                      <span className="text-[8.5px] font-mono font-bold text-neutral-400 block uppercase tracking-wider">
                        STYLE TAXONOMY:
                      </span>
                      <p className="font-sans font-extrabold text-[#111111] text-xs uppercase">
                        {gene.stylePreset} PRESET
                      </p>
                      <span className="text-[9.5px] text-neutral-500 block leading-relaxed">
                        Enforces precise grid boundaries, shape curves limitations, and layout element densities inside the builder environment.
                      </span>
                    </div>

                    <div className="bg-neutral-50 p-4 border border-neutral-200/60 rounded-2xl space-y-2">
                      <span className="text-[8.5px] font-mono font-bold text-neutral-400 block uppercase tracking-wider">
                        MOOD TAXONOMY:
                      </span>
                      <p className="font-sans font-extrabold text-[#111111] text-xs uppercase">
                        {gene.moodPreset} DIRECTION
                      </p>
                      <span className="text-[9.5px] text-neutral-500 block leading-relaxed">
                        Defines contrast indexes, empty canvas voids ratio targets, and filters neon or cheap colorful saturation overflows.
                      </span>
                    </div>
                  </div>

                  {/* SECTION A: SEMANTIC GENOME & STORY BOARD */}
                  <div className="border border-neutral-200/80 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-100 pb-2">
                      <span className="text-sm">📝</span>
                      <h4 className="font-sans font-bold text-xs uppercase text-neutral-800 tracking-wider">
                        Semantic Genome & Storyline
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-sans text-neutral-700">
                      <div className="space-y-1">
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Archetype Archeology:</span>
                        <p className="font-semibold text-neutral-900">{gene.semantic_dna.archetype}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Aesthetic Value Pillars:</span>
                        <p className="font-semibold text-neutral-900 leading-snug">{gene.semantic_dna.valueProps.join(" • ")}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Design Genesis Source:</span>
                        <p className="text-neutral-600 leading-relaxed">{gene.semantic_dna.inspirationSource}</p>
                      </div>

                      <div className="space-y-1">
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Suited Emotional Expression:</span>
                        <p className="text-neutral-600 leading-relaxed">{gene.semantic_dna.emotionalExpression}</p>
                      </div>
                    </div>

                    {/* MOODBOARD COLOR SWATCHES */}
                    <div className="pt-3 border-t border-neutral-100 space-y-2.5">
                      <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Inspirational Moodboard Swatches:</span>
                      <div className="flex flex-wrap items-center gap-4">
                        {gene.semantic_dna.moodboardSwatches.map((hex, i) => (
                          <div key={hex + i} className="flex items-center gap-2.5 bg-neutral-50 border border-neutral-200/60 p-1.5 rounded-xl font-mono text-[8.5px]">
                            <div className="w-6 h-6 rounded-lg border border-neutral-300 shadow-sm" style={{ backgroundColor: hex }} />
                            <div>
                              <p className="font-bold text-neutral-800">{hex}</p>
                              <span className="text-[7px] tracking-tight opacity-50 block uppercase">Color {i + 1}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* SECTION B: BEHAVIORAL INTERACTIVE GENOME */}
                  <div className="border border-neutral-200/80 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center gap-2 border-b border-neutral-100 pb-2">
                      <span className="text-sm">⚙️</span>
                      <h4 className="font-sans font-bold text-xs uppercase text-neutral-800 tracking-wider">
                        Behavioral Animation & Interaction Blueprints
                      </h4>
                    </div>

                    <div className="space-y-3 font-sans text-xs">
                      <div>
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block mb-1">Interaction Micro-Patterns:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {gene.behavioral_dna.interactionPatterns.map((pt, i) => (
                            <span key={pt + i} className="bg-neutral-50 border border-neutral-200/60 px-2 py-0.5 rounded text-[10px] text-neutral-700">
                              • {pt}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block mb-1">Cubic-Bezier Curves & Mass Spring Specs:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {gene.behavioral_dna.animationCurves.map((cr, i) => (
                            <span key={cr + i} className="bg-neutral-50 border border-neutral-200/60 px-2.5 py-0.5 rounded text-[10px] text-neutral-700 font-mono">
                              friction: {cr}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div>
                        <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block mb-1">Micro Interaction Target:</span>
                        <div className="flex flex-wrap gap-1.5">
                          {gene.behavioral_dna.microInteractions.map((mi, i) => (
                            <span key={mi + i} className="bg-neutral-50 border border-neutral-200/60 px-2 py-0.5 rounded text-[10px] text-neutral-750">
                              ⚡ {mi}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2.5 border-t border-neutral-50 grid grid-cols-2 gap-4">
                        <div>
                          <span className="font-mono text-[8px] uppercase text-neutral-450 font-bold block">Grid Division Constant:</span>
                          <span className="font-mono text-neutral-700 block font-extrabold mt-0.5">{gene.behavioral_dna.gridRatios}</span>
                        </div>
                        <div>
                          <span className="font-mono text-[8px] uppercase text-neutral-450 font-extrabold block">Required Minimum Void Ratio:</span>
                          <span className="font-mono text-neutral-700 block font-extrabold mt-0.5">{genomeDetailTarget.bgColor === "#171614" ? "75%" : "60%"} Air Breathing Constraint</span>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

                {/* Modal Footer */}
                <div className="p-4 border-t border-neutral-100 bg-neutral-50 flex items-center justify-between font-mono text-[9px] rounded-b-3xl">
                  <span className="text-neutral-400 uppercase">GENOME ENFORCED DIRECTLY BY WHITE COSMOS LUXURY ENGINE</span>
                  <button
                    onClick={() => setGenomeDetailTarget(null)}
                    className="px-4 py-2 bg-neutral-950 text-white hover:bg-neutral-800 rounded-xl font-bold uppercase transition active:scale-95 cursor-pointer"
                  >
                    DISMISS BLUEPRINT
                  </button>
                </div>
              </motion.div>
            </motion.div>
          );
        })()}
      </AnimatePresence>
      
    </div>
  );
}
