# Servicios y Todo — Design System

Constructora familiar en Mexicali, Baja California. Construye y remodela hogares para familias, y les da mantenimiento. The brand is warm, friendly and hard-working: a golden-hour palette of cream and one vivid orange, a hand-lettered script wordmark, and a smiling cactus mascot in a hard hat.

**Sources provided:**
- `uploads/ServiciosyTodoDESIGN-sanitized.md` — full style reference (tokens, components, do's/don'ts). Ground truth for all values.
- Logo PNGs (4 lockups) — copied into `assets/`.
- No codebase, Figma, or font binaries were provided.

## Content fundamentals

- **Language:** Spanish (es-MX). All UI copy, headings and CTAs in Spanish.
- **Voice:** warm, direct, family-to-family — but respectful: address the customer as **usted** ("Obtenga el hogar cómodo y bello que su familia merece", "Deje el mantenimiento de su hogar en manos de expertos"). First person plural for the company ("Somos una constructora familiar"). CTAs often speak AS the customer in first person ("Construyan mi hogar", "Me interesa", "Quiero trabajar con su constructora familiar").
- **Casing:** headline-style Title Case on big headlines ("Remodelaciones Descabelladamente Hermosas..."); sentence case for body. Eyebrows/labels uppercase.
- **No emoji.** Personality comes from the mascot, the warm palette, and playful concrete promises ("0 dolores de cabeza", "una lasaña deliciosa", "calidad dorada").
- **Vibe:** trustworthy neighborhood builder — confident, long-form persuasive copy, honest and specific ("jamás nos han corrido por mala calidad").
- Real CTAs: "Empecemos", "Construyamos el hogar de mis sueños", "Me interesa hablar con ustedes", "Quiero darle mantenimiento a mi hogar".
- Key facts: 50+ clientes felices · 150+ proyectos completados · 30+ años trabajando. Fundador: Constructor Eduardo Machado. Contacto: contacto.serviciosytodo@gmail.com · WhatsApp +52 686 111 4223 · Lun–Vie 9–6, Sáb 9–2.
- Full verbatim site copy: `guidelines/site-copy.md` (extracted from `uploads/Framework-y-Texto-Sitio-Web-Servicios-y-Todo.docx.pdf`).

## Visual foundations

- **Canvas:** every page is cream `#fff8f1` — never pure white. White `#ffffff` is reserved for cards/inputs floating above.
- **Color:** one chromatic accent, Ember Flame `#fa5d00`, for every CTA, link, active state, eyebrow, icon accent. All other color is warm gray (Ink Black `#1d1e1c` text → Warm Stone → Driftwood → Smoke). A restrained secondary, Cactus Green `#2e5d43` (from the mascot), may appear only in brand illustration contexts — never as a UI accent.
- **Type:** Plus Jakarta Sans (substitute for the unnamed geometric sans) for all UI/body/headings ≤50px, 0.015em tracking, weights 400–700. Lora (serif substitute) ONLY for the 72px hero display line. The script lettering exists only inside the logo PNGs — never typeset script.
- **Radii:** 16px buttons/inputs/images, 20px cards, 999px tags. Never 0–4px corners.
- **Shadows:** warm only — `--shadow-sm` rgba(0,0,0,.2) 0 1px 4px for buttons; `--shadow-lg` rgba(250,166,0,.25) 6px 4px 24px warm glow for cards. No cool/blue shadows.
- **Backgrounds:** flat cream; heroes may carry a soft flowing wash of orange→marigold→peach at 30–50% opacity behind content. No dark bands, no patterns, no textures.
- **Imagery:** photos of real projects (homes, remodels) in white cards, 16px radius, warm shadow, sometimes floating at slight offsets. Warm color grading. No stock lifestyle clichés, no 3D renders.
- **Animation:** restrained — 120–200ms ease transitions. Hover: orange darkens ~10% (`--accent-hover` #e05400), links underline. Press: slight darken; no shrink/bounce.
- **Focus:** 2px orange outline, 4px offset.
- **Borders:** 1px Bone `#c0bbb6` on inputs; 1px Mist `#d9d9d9` hairlines/dividers.
- **Layout:** centered 1200px max-width, 64–80px section gaps, 32–40px card padding, 16–24px element gaps. Sticky slim top nav.
- **Transparency/blur:** not used; depth comes from warm shadows.

## Iconography

- Dark `#1d1e1c` geometric icons, outlined, ~48px above feature-card headings; no color, no decoration. Trade symbols (hammer, paint roller, wrench, plug, house) echo the tool silhouettes in the square logo.
- **Substitution:** no icon assets were provided; use **Lucide** from CDN (`lucide` UMD or lucide-static SVGs) — matches the geometric outline style. Flagged for replacement if the brand adopts its own set.
- Service-category symbols sit in 48px white circles (`SymbolCircle`). No emoji, no unicode-glyph icons.
- Logos (in `assets/`): `logo-horizontal.png` (for light bg), `logo-horizontal-cream.png` (for orange/dark bg), `logo-square.png`, `logo-circle.png` (avatar). The mascot (cactus in hard hat) appears only within these lockups — never redraw it.

## Index

- `styles.css` → `tokens/` (fonts, colors, typography, spacing, effects, base)
- `assets/` — logo lockups
- `guidelines/` — foundation specimen cards (Design System tab) + `site-copy.md` (verbatim website copy inventory)
- `components/actions/` — Button, TextLink
- `components/forms/` — Input
- `components/content/` — SectionHeading, FeatureCard, SymbolCircle, PreviewCard, TrustRow, FeatureGrid
- `components/navigation/` — NavBar
- `components/decor/` — GradientWash
- `ui_kits/website/` — marketing site: Inicio, Servicios, Construcción, Remodelación, Mantenimiento, Trabajo (proyectos), Misión (sobre nosotros), Contacto — real copy from the site inventory
- `SKILL.md` — agent skill entry point

Component inventory follows the style reference exactly (11 families). **Intentional additions:** none.

## Caveats / substitutions

- Fonts: Plus Jakarta Sans + Lora are Google Fonts stand-ins; provide real font files to replace `tokens/fonts.css`.
- Icons: Lucide CDN stand-in.
- No project photography was provided; UI kit uses neutral placeholders. No separate Proyectos page exists in the copy inventory — that screen uses the gallery structure from the implementation notes with placeholders.
