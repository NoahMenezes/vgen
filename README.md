<div align="center">

<!-- Animated SVG Header -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 280" width="100%" style="max-width:800px">
  <defs>
    <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" style="stop-color:#ff2d6b;stop-opacity:1">
        <animate attributeName="stop-color" values="#ff2d6b;#ffd36b;#06b6d4;#a855f7;#ff2d6b" dur="8s" repeatCount="indefinite"/>
      </stop>
      <stop offset="100%" style="stop-color:#6a0a2a;stop-opacity:1">
        <animate attributeName="stop-color" values="#6a0a2a;#a855f7;#06b6d4;#ff2d6b;#6a0a2a" dur="8s" repeatCount="indefinite"/>
      </stop>
    </linearGradient>
    <filter id="glow">
      <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
      <feMerge>
        <feMergeNode in="coloredBlur"/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>
  <!-- Floating background particles -->
  <circle cx="100" cy="60" r="2" fill="#ff2d6b" opacity="0.6">
    <animate attributeName="cy" values="60;40;60" dur="4s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.6;0.2;0.6" dur="4s" repeatCount="indefinite"/>
  </circle>
  <circle cx="200" cy="200" r="1.5" fill="#06b6d4" opacity="0.5">
    <animate attributeName="cy" values="200;170;200" dur="5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="600" cy="50" r="2.5" fill="#a855f7" opacity="0.6">
    <animate attributeName="cy" values="50;80;50" dur="3.5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="700" cy="180" r="1.8" fill="#ffd36b" opacity="0.5">
    <animate attributeName="cy" values="180;150;180" dur="4.5s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="0.5;0.1;0.5" dur="4.5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="350" cy="30" r="1.2" fill="#22c55e" opacity="0.4">
    <animate attributeName="cx" values="350;370;350" dur="6s" repeatCount="indefinite"/>
  </circle>
  <circle cx="500" cy="230" r="1" fill="#ec4899" opacity="0.4">
    <animate attributeName="cx" values="500;520;500" dur="7s" repeatCount="indefinite"/>
    <animate attributeName="cy" values="230;210;230" dur="3s" repeatCount="indefinite"/>
  </circle>
  <!-- Main Title -->
  <text x="400" y="120" text-anchor="middle" font-family="Georgia, serif" font-size="72" font-weight="400" letter-spacing="8" fill="url(#grad1)" filter="url(#glow)">
    Vgen
    <animate attributeName="letter-spacing" values="8;12;8" dur="5s" repeatCount="indefinite"/>
  </text>
  <!-- Subtitle -->
  <text x="400" y="170" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="300" letter-spacing="6" fill="#a1a1aa" text-transform="uppercase">
    Next-Generation Visual Synthesis
  </text>
  <!-- Tagline pills -->
  <rect x="180" y="200" rx="20" ry="20" width="120" height="32" fill="none" stroke="#ff2d6b" stroke-width="1" opacity="0.8">
    <animate attributeName="opacity" values="0.8;0.4;0.8" dur="3s" repeatCount="indefinite"/>
  </rect>
  <text x="240" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#ff2d6b" letter-spacing="2">Web</text>

  <rect x="340" y="200" rx="20" ry="20" width="120" height="32" fill="none" stroke="#06b6d4" stroke-width="1" opacity="0.8">
    <animate attributeName="opacity" values="0.4;0.8;0.4" dur="3s" repeatCount="indefinite"/>
  </rect>
  <text x="400" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#06b6d4" letter-spacing="2">App</text>

  <rect x="500" y="200" rx="20" ry="20" width="120" height="32" fill="none" stroke="#a855f7" stroke-width="1" opacity="0.8">
    <animate attributeName="opacity" values="0.6;1;0.6" dur="3.5s" repeatCount="indefinite"/>
  </rect>
  <text x="560" y="221" text-anchor="middle" font-family="Arial, sans-serif" font-size="11" fill="#a855f7" letter-spacing="2">AI Agents</text>

  <!-- Animated line under header -->
  <line x1="200" y1="255" x2="600" y2="255" stroke="url(#grad1)" stroke-width="1" opacity="0.5">
    <animate attributeName="x1" values="200;300;200" dur="6s" repeatCount="indefinite"/>
    <animate attributeName="x2" values="600;500;600" dur="6s" repeatCount="indefinite"/>
  </line>
</svg>

<br/>

<!-- Animated tech badges -->
<a href="https://nextjs.org"><img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" style="display:inline-block;transition:transform 0.3s" onmouseover="this.style.transform='scale(1.1)'" onmouseout="this.style.transform='scale(1)'"/></a>
<a href="https://react.dev"><img src="https://img.shields.io/badge/React_19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19"/></a>
<a href="https://www.typescriptlang.org"><img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5"/></a>
<a href="https://tailwindcss.com"><img src="https://img.shields.io/badge/Tailwind_v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind v4"/></a>
<a href="https://threejs.org"><img src="https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js"/></a>
<a href="https://gsap.com"><img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP"/></a>
<a href="https://www.framer.com/motion"><img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion"/></a>
<a href="https://lenis.studiofreight.com"><img src="https://img.shields.io/badge/Lenis-8B5CF6?style=for-the-badge&logo=&logoColor=white" alt="Lenis"/></a>

</div>

<br/>

---

**Vgen** is a modern production collective and digital agency specializing in **Web Development, App Development, and AI Agent integrations**. This Next.js 16 application serves as the agency's flagship marketing website — a visually immersive, animation-rich single-page experience featuring a Three.js-powered particle storm, GSAP scroll-triggered reveals, a curvy animated service timeline with chromatic beam, and Lenis-powered smooth scrolling.

---

## ✨ Features

<div align="center">

<!-- Animated Feature SVG -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 140" width="100%" style="max-width:700px">
  <defs>
    <linearGradient id="fg1" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#ff2d6b"/>
      <stop offset="100%" stop-color="#a855f7"/>
    </linearGradient>
  </defs>
  <!-- Feature cards -->
  <rect x="10" y="10" rx="16" ry="16" width="210" height="120" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="115" y="45" text-anchor="middle" font-family="Arial" font-size="28" fill="#ff2d6b">🎨</text>
  <text x="115" y="75" text-anchor="middle" font-family="Arial" font-size="13" fill="#fff" font-weight="600">Three.js Storm</text>
  <text x="115" y="95" text-anchor="middle" font-family="Arial" font-size="10" fill="#666">50K particles, GLSL</text>
  <rect x="10" y="10" rx="16" ry="16" width="210" height="120" fill="none" stroke="#ff2d6b" stroke-width="1.5" opacity="0">
    <animate attributeName="opacity" values="0;0.6;0" dur="3s" repeatCount="indefinite"/>
  </rect>

  <rect x="245" y="10" rx="16" ry="16" width="210" height="120" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="350" y="45" text-anchor="middle" font-family="Arial" font-size="28" fill="#06b6d4">🔄</text>
  <text x="350" y="75" text-anchor="middle" font-family="Arial" font-size="13" fill="#fff" font-weight="600">Scroll Animations</text>
  <text x="350" y="95" text-anchor="middle" font-family="Arial" font-size="10" fill="#666">GSAP + Framer Motion</text>
  <rect x="245" y="10" rx="16" ry="16" width="210" height="120" fill="none" stroke="#06b6d4" stroke-width="1.5" opacity="0">
    <animate attributeName="opacity" values="0;0;0.6;0" dur="4s" repeatCount="indefinite"/>
  </rect>

  <rect x="480" y="10" rx="16" ry="16" width="210" height="120" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="585" y="45" text-anchor="middle" font-family="Arial" font-size="28" fill="#a855f7">⚡</text>
  <text x="585" y="75" text-anchor="middle" font-family="Arial" font-size="13" fill="#fff" font-weight="600">Smooth Scroll</text>
  <text x="585" y="95" text-anchor="middle" font-family="Arial" font-size="10" fill="#666">Lenis integration</text>
  <rect x="480" y="10" rx="16" ry="16" width="210" height="120" fill="none" stroke="#a855f7" stroke-width="1.5" opacity="0">
    <animate attributeName="opacity" values="0;0;0;0.6;0" dur="5s" repeatCount="indefinite"/>
  </rect>
</svg>

</div>

- **🌀 Three.js Particle Storm** — 50K GPU-accelerated particles with custom GLSL shaders, cursor repel, scroll-driven explosion
- **📜 GSAP ScrollTrigger** — Word-by-word reveals, clip-path transitions, sticky pinned panels, horizontal scroll track
- **🎭 Framer Motion** — Services timeline with color-cycling beam, staggered contact section reveals
- **💨 Lenis Smooth Scroll** — Damped exponential easing with GSAP ticker synchronization
- **🎯 Device Detection** — 86 device profiles, adaptive particle counts and layouts
- **📱 Fully Responsive** — Fluid typography with `clamp()`, mobile-optimized team carousel and contact form

---

## 🚀 Quick Start

```bash
bun install        # Install dependencies
bun run dev        # Start Turbopack dev server (localhost:3000)
bun run build      # Production build
bun run lint       # Run ESLint
```

---

## 🏗️ Project Structure

```
vgen/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout — fonts, metadata, SmoothScroll
│   ├── page.tsx                  # Home page → renders LogoIntro
│   └── globals.css               # Tailwind v4 + custom properties
├── components/
│   ├── LogoIntro/                # Page orchestrator, intro sequence, burger menu
│   ├── HeroSection/              # Landing, horizontal track, team carousel, services
│   │   ├── StormBackground.tsx    # Three.js particle storm (473 lines)
│   │   ├── ScrollReveal.tsx       # Word-by-word scroll reveal
│   │   └── TeamCarousel           # Inline expand-on-hover team cards
│   ├── AboutSection/             # Mission + sticky pillar cards
│   ├── ContactSection/           # WhatsApp-integrated contact form
│   ├── FlowingMenu/              # Marquee overlay navigation
│   ├── common/SmoothScroll.tsx   # Lenis + GSAP integration
│   └── DeviceLogic/              # 86-device detection database + hook
├── hooks/useResponsive.ts        # Device detection re-export
└── public/                       # Team headshots (JPEG)
```

---

## 🧩 Component Architecture

<div align="center">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 380" width="100%" style="max-width:700px">
  <defs>
    <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0,0 L10,5 L0,10 Z" fill="#555"/>
    </marker>
    <linearGradient id="boxGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1a1a2e"/>
      <stop offset="100%" stop-color="#16213e"/>
    </linearGradient>
  </defs>
  <!-- Root -->
  <rect x="250" y="10" rx="12" ry="12" width="200" height="40" fill="url(#boxGrad1)" stroke="#ff2d6b" stroke-width="1.5"/>
  <text x="350" y="35" text-anchor="middle" font-family="monospace" font-size="13" fill="#fff" font-weight="bold">layout.tsx</text>
  <line x1="350" y1="50" x2="350" y2="70" stroke="#555" stroke-width="1.5" marker-end="url(#arrow)"/>
  <!-- LogoIntro -->
  <rect x="250" y="70" rx="12" ry="12" width="200" height="40" fill="#1a1a2e" stroke="#06b6d4" stroke-width="1.5">
    <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="3s" repeatCount="indefinite"/>
  </rect>
  <text x="350" y="95" text-anchor="middle" font-family="monospace" font-size="13" fill="#fff" font-weight="bold">LogoIntro</text>
  <!-- Branches -->
  <line x1="250" y1="90" x2="150" y2="130" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="450" y1="90" x2="550" y2="130" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="350" y1="110" x2="350" y2="130" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="150" y1="130" x2="150" y2="150" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="550" y1="130" x2="550" y2="150" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <!-- HeroSection -->
  <rect x="50" y="150" rx="12" ry="12" width="200" height="40" fill="#1a1a2e" stroke="#22c55e" stroke-width="1.5"/>
  <text x="150" y="175" text-anchor="middle" font-family="monospace" font-size="12" fill="#fff">HeroSection</text>
  <!-- AboutSection -->
  <rect x="250" y="150" rx="12" ry="12" width="200" height="40" fill="#1a1a2e" stroke="#a855f7" stroke-width="1.5">
    <animate attributeName="stroke-opacity" values="0.5;1;0.5" dur="2.5s" repeatCount="indefinite"/>
  </rect>
  <text x="350" y="175" text-anchor="middle" font-family="monospace" font-size="12" fill="#fff">AboutSection</text>
  <!-- ContactSection -->
  <rect x="450" y="150" rx="12" ry="12" width="200" height="40" fill="#1a1a2e" stroke="#ec4899" stroke-width="1.5"/>
  <text x="550" y="175" text-anchor="middle" font-family="monospace" font-size="12" fill="#fff">ContactSection</text>
  <!-- Sub-components -->
  <line x1="150" y1="190" x2="150" y2="210" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="350" y1="190" x2="350" y2="210" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="550" y1="190" x2="550" y2="210" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <!-- Sub items -->
  <rect x="30" y="210" rx="8" ry="8" width="100" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="80" y="230" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">StormBg</text>
  <rect x="150" y="210" rx="8" ry="8" width="100" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="200" y="230" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">ScrollReveal</text>
  <rect x="300" y="210" rx="8" ry="8" width="100" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="350" y="230" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">FlowingMenu</text>
  <rect x="500" y="210" rx="8" ry="8" width="100" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="550" y="230" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">SmoothScroll</text>
  <!-- Bottom row -->
  <line x1="80" y1="240" x2="80" y2="270" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="350" y1="240" x2="350" y2="270" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <line x1="550" y1="240" x2="550" y2="270" stroke="#555" stroke-width="1" marker-end="url(#arrow)"/>
  <rect x="10" y="270" rx="8" ry="8" width="140" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="80" y="290" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">useDeviceDetection</text>
  <rect x="280" y="270" rx="8" ry="8" width="140" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="350" y="290" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">DeviceProfiles</text>
  <rect x="480" y="270" rx="8" ry="8" width="140" height="30" fill="#0d0d0d" stroke="#333" stroke-width="1"/>
  <text x="550" y="290" text-anchor="middle" font-family="monospace" font-size="9" fill="#999">useResponsive</text>
  <!-- Animated glow dot -->
  <circle cx="350" cy="335" r="4" fill="#ff2d6b">
    <animate attributeName="r" values="4;8;4" dur="2s" repeatCount="indefinite"/>
    <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/>
  </circle>
  <text x="350" y="360" text-anchor="middle" font-family="Arial" font-size="10" fill="#666">~2,700 lines TypeScript/TSX</text>
</svg>
</div>

---

## 🎬 Animation System

| Engine | Usage | Key Features |
|--------|-------|-------------|
| **GSAP + ScrollTrigger** | Primary scroll engine | Clip-path wipes, pinned panels, word reveals, marquee loops |
| **Framer Motion** | Declarative | Color-cycling beam (`useTransform`), staggered reveals |
| **Lenis** | Smooth scroll | Damped exponential easing, GSAP ticker sync |
| **CSS Transitions** | State changes | Logo intro (1.8s), burger menu (0.4s), team cards (600ms) |

**Custom easing:** `cubic-bezier(0.16, 1, 0.3, 1)` — used across all major transitions for a signature springy-smooth feel.

---

## 🌩️ Three.js Storm Background

<div align="center">
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 120" width="100%" style="max-width:600px">
  <defs>
    <radialGradient id="orb">
      <stop offset="0%" stop-color="#6a0a2a"/>
      <stop offset="50%" stop-color="#ff2d6b"/>
      <stop offset="100%" stop-color="#ffd36b"/>
    </radialGradient>
  </defs>
  <circle cx="300" cy="60" r="45" fill="none" stroke="#ff2d6b" stroke-width="0.5" opacity="0.3">
    <animate attributeName="r" values="45;50;45" dur="4s" repeatCount="indefinite"/>
  </circle>
  <circle cx="300" cy="60" r="35" fill="none" stroke="#ffd36b" stroke-width="0.5" opacity="0.2">
    <animate attributeName="r" values="35;42;35" dur="5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="300" cy="60" r="25" fill="url(#orb)" opacity="0.6">
    <animate attributeName="opacity" values="0.6;0.8;0.6" dur="3s" repeatCount="indefinite"/>
  </circle>
  <!-- Particles -->
  <circle cx="250" cy="40" r="1.5" fill="#ff2d6b">
    <animate attributeName="cx" values="250;300;250" dur="6s" repeatCount="indefinite"/>
    <animate attributeName="cy" values="40;30;40" dur="3s" repeatCount="indefinite"/>
  </circle>
  <circle cx="350" cy="80" r="1" fill="#ffd36b">
    <animate attributeName="cx" values="350;280;350" dur="7s" repeatCount="indefinite"/>
    <animate attributeName="cy" values="80;60;80" dur="4s" repeatCount="indefinite"/>
  </circle>
  <circle cx="270" cy="70" r="1.2" fill="#06b6d4">
    <animate attributeName="cx" values="270;320;270" dur="5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="340" cy="45" r="0.8" fill="#a855f7">
    <animate attributeName="cy" values="45;65;45" dur="3.5s" repeatCount="indefinite"/>
  </circle>
  <!-- Labels -->
  <text x="80" y="110" text-anchor="middle" font-family="monospace" font-size="9" fill="#666">50K particles</text>
  <text x="200" y="110" text-anchor="middle" font-family="monospace" font-size="9" fill="#666">3-stop color gradient</text>
  <text x="340" y="110" text-anchor="middle" font-family="monospace" font-size="9" fill="#666">Cursor repel</text>
  <text x="470" y="110" text-anchor="middle" font-family="monospace" font-size="9" fill="#666">Scroll explosion</text>
</svg>
</div>

- **50,000 particles** distributed on a sphere (Marsaglia method), biased toward outer shell
- **Custom GLSL shaders** — wobble, swirl, blow-up, color gradient (core→mid→rim)
- **Post-processing** — EffectComposer with flame/halo color overlay
- **Scroll response** — Camera dolly, particle explosion, group scale/rotation
- **Mouse response** — Parallax camera shift, particle repel with activity fade

---

## 📱 Responsive Strategy

| Breakpoint | Width | Target |
|-----------|-------|--------|
| `sm` | 640px | Large phones / landscape |
| `md` | 768px | Tablets |
| `lg` | 1024px | Laptops |
| `xl` | 1280px | Desktops |
| `2xl` | 1536px | Large monitors |

**Device detection** matches against 86 known device profiles (iPhone, Galaxy, Pixel, iPad, MacBook, etc.) with intelligent fallback breakpoints. Particle counts scale: 15K (mobile) / 30K (tablet) / 50K (desktop).

---

## 👥 Team

| Name | Role | Links |
|------|------|-------|
| **Noah Menezes** | Developer | [Instagram](https://www.instagram.com/noah_menezes09/) · [LinkedIn](https://www.linkedin.com/in/noah-menezes-26066a351/) |
| **Vibhu Porobo** | SEO Specialist | [Instagram](https://www.instagram.com/vibhuporobo/) · [LinkedIn](https://www.linkedin.com/in/vibhu-porobo-a26521338/) |
| **Jared Furtado** | Founder & Sales Executive | [LinkedIn](https://www.linkedin.com/in/jared-furtado/) |
| **Piyush Prajapat** | Sales Executive & Content Designer | [Instagram](https://www.instagram.com/piyush.ing19/) · [LinkedIn](https://www.linkedin.com/in/piyush-prajapat/) |
| **Gangavarapu Kaarthikeya** | Developer | [Instagram](https://www.instagram.com/kaarthikeya_450/) · [LinkedIn](https://www.linkedin.com/in/gangavarapu-kaarthikeya-836790324/) |

---

## 🛠️ Tech Stack

<div align="center">

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 160" width="100%" style="max-width:650px">
  <!-- Row 1 -->
  <rect x="10" y="5" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="82" y="28" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Next.js 16</text>
  <rect x="10" y="5" rx="8" ry="8" width="145" height="35" fill="none" stroke="#ff2d6b" stroke-width="1" opacity="0">
    <animate attributeName="opacity" values="0;0.6;0" dur="4s" repeatCount="indefinite"/>
  </rect>

  <rect x="170" y="5" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="242" y="28" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">React 19</text>
  <rect x="170" y="5" rx="8" ry="8" width="145" height="35" fill="none" stroke="#06b6d4" stroke-width="1" opacity="0">
    <animate attributeName="opacity" values="0;0;0.6;0" dur="4.5s" repeatCount="indefinite"/>
  </rect>

  <rect x="330" y="5" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="402" y="28" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">TypeScript 5</text>
  <rect x="330" y="5" rx="8" ry="8" width="145" height="35" fill="none" stroke="#22c55e" stroke-width="1" opacity="0">
    <animate attributeName="opacity" values="0;0;0;0.6;0" dur="5s" repeatCount="indefinite"/>
  </rect>

  <rect x="490" y="5" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="562" y="28" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Tailwind v4</text>

  <!-- Row 2 -->
  <rect x="10" y="50" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="82" y="73" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Three.js</text>
  <rect x="170" y="50" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="242" y="73" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">GSAP 3.15</text>
  <rect x="330" y="50" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="402" y="73" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Framer Motion</text>
  <rect x="490" y="50" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="562" y="73" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Lenis</text>

  <!-- Row 3 -->
  <rect x="10" y="95" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="82" y="118" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Lucide React</text>
  <rect x="170" y="95" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="242" y="118" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">ESLint 9</text>
  <rect x="330" y="95" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="402" y="118" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Bun</text>
  <rect x="490" y="95" rx="8" ry="8" width="145" height="35" fill="#111" stroke="#333" stroke-width="1"/>
  <text x="562" y="118" text-anchor="middle" font-family="monospace" font-size="11" fill="#fff">Turbopack</text>
</svg>

</div>

---

## 🔧 Configuration

```ts
// next.config.ts — minimal, all defaults
const nextConfig: NextConfig = {};
```

```json
// tsconfig.json — strict mode, @/ alias
{ "compilerOptions": { "strict": true, "paths": { "@/*": ["./*"] } } }
```

---

## ⚠️ Known Caveats

- **WhatsApp number** `919999999999` is a placeholder — replace before deploy
- **`haloTexture`** in the post-processing shader is always `null` — harmless, produces no visible effect
- **External images** from `picsum.photos` need `remotePatterns` config in production
- **Three.js** (~550KB) is imported eagerly — consider `next/dynamic` with `ssr: false`
- **Reduced motion** support (`prefers-reduced-motion`) not yet implemented

---

## 📄 License

Private · All rights reserved © Vgen Agency

---

<div align="center">

<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 30" width="100%" style="max-width:400px">
  <circle cx="30" cy="15" r="3" fill="#ff2d6b">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite"/>
  </circle>
  <circle cx="60" cy="15" r="3" fill="#06b6d4">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="0.2s"/>
  </circle>
  <circle cx="90" cy="15" r="3" fill="#22c55e">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite" begin="0.4s"/>
  </circle>
  <circle cx="120" cy="15" r="3" fill="#a855f7">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="0.6s"/>
  </circle>
  <circle cx="150" cy="15" r="3" fill="#ec4899">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite" begin="0.8s"/>
  </circle>
  <circle cx="180" cy="15" r="3" fill="#f97316">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="1s"/>
  </circle>
  <circle cx="210" cy="15" r="3" fill="#ff2d6b">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite" begin="1.2s"/>
  </circle>
  <circle cx="240" cy="15" r="3" fill="#06b6d4">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="1.4s"/>
  </circle>
  <circle cx="270" cy="15" r="3" fill="#22c55e">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite" begin="1.6s"/>
  </circle>
  <circle cx="300" cy="15" r="3" fill="#a855f7">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="1.8s"/>
  </circle>
  <circle cx="330" cy="15" r="3" fill="#ec4899">
    <animate attributeName="cy" values="15;10;15" dur="1.5s" repeatCount="indefinite" begin="2s"/>
  </circle>
  <circle cx="360" cy="15" r="3" fill="#f97316">
    <animate attributeName="cy" values="15;20;15" dur="1.5s" repeatCount="indefinite" begin="2.2s"/>
  </circle>
</svg>

<br/>
<sup><i>Built with Next.js 16 · React 19 · Three.js · GSAP · Framer Motion · Lenis · Tailwind CSS v4</i></sup>

</div>
