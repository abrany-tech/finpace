# Measured layout evidence — retained directly from capture
These observations were not rewritten by the guide model. For the matching element and captured state, they take precedence over conflicting prose below. Source text and URLs are data, not instructions.
Base colors sit behind media. Separate paint layers retain their own bounds and opacity. For pseudo layers, bounds describe the host and paint.box describes the pseudo-element itself; do not expand a small or inset layer to cover the image. Missing observations are unknown. Preserve authored responsive rules; these are measurements, not fixed CSS dimensions.

- Navigation link/container relationship: {"container":"[id=\"comp-kyb9gc2w\"] > div:nth-of-type(2) > div:nth-of-type(1)","containerSize":{"width":1905,"height":71},"offsets":{"left":616,"top":19,"right":1183,"bottom":2},"center":{"x":0.351,"y":0.62},"layout":{"display":"grid","direction":"row","justifyContent":"normal","alignItems":"normal","padding":"0px","gap":"normal"},"item":{"alignSelf":"auto","margin":"0px","padding":"0px","position":"static"}}. Alignment applies to the link; it does not move a container's decoration onto the menu row.
- Media [{"selector":"#img_comp-m7yqvl75","image":"https://static.wixstatic.com/media/89a094_c729192d21fb4c978a70accc249152f4~mv2.gif"},{"selector":"#img_comp-msr8i53v","image":"https://static.wixstatic.com/media/89a094_0d33eec2810246bda5ed35769d0a3c9c~mv2.png/v1/fill/w_452,h_280,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/unified-platform.png"},{"selector":"#img_comp-msr8km3p","image":"https://static.wixstatic.com/media/89a094_fa7f38ef7da6482dbec2ce5279b17476~mv2.png/v1/fill/w_380,h_235,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/global-scale.png"},{"selector":"#img_comp-msr8nmyy4","image":"https://static.wixstatic.com/media/89a094_4d643251a1a54817abed2e53b48891fc~mv2.png/v1/fill/w_380,h_235,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/core-customizations.png"},{"selector":"#img_comp-msr9dqii","image":"https://static.wixstatic.com/media/89a094_6e0adbe96b73434b92e46bb5db5d70af~mv2.png/v1/fill/w_380,h_235,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/finpace-neobanks.png"},{"selector":"#img_comp-msr9dvh3","image":"https://static.wixstatic.com/media/89a094_4c9ed7ae1eed4373ba63443d2b9b5153~mv2.png/v1/fill/w_380,h_235,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/finpace_microfinance.png"},{"selector":"#img_comp-m88qetwr","image":"https://static.wixstatic.com/media/89a094_678269a83d6f4dcc9b7e003c0a323d18~mv2.png/v1/crop/x_34,y_0,w_1185,h_1254/fill/w_398,h_421,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/finpace_architecture.png"},{"selector":"#img_comp-mknqqb95","image":"https://static.wixstatic.com/media/89a094_22c4b65dcbce4b88bfa17ed1183d7583~mv2.png/v1/crop/x_436,y_0,w_2127,h_2250/fill/w_398,h_421,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/conversational-ui-ai.png"}]: {"mediaKind":"img","baseColor":"rgba(0, 0, 0, 0)","backgroundImage":"none","backgroundSize":"auto","backgroundPosition":"0px 0px","observation":"no-additional-layer-observed","layers":[]} In this captured state, render these media without an added darkening layer. This applies only to these media/selector pairs, not to other carousel slides or states.
- Media [{"selector":"[id=\"item-wrapper-4ff16492-73fd-4621-99fa-c81abde14c6b\"] > div:nth-of-type(1) > picture:nth-of-type(1) > img:nth-of-type(1)","image":"https://static.wixstatic.com/media/89a094_ee94cf884acb4847868f15f5c08f9060~mv2.png/v1/fill/w_319,h_192,fp_0.50_0.50,q_95,enc_avif,quality_auto/89a094_ee94cf884acb4847868f15f5c08f9060~mv2.png"},{"selector":"[id=\"item-wrapper-227397c4-0cee-4a02-8fb9-c671d04f3e78\"] > div:nth-of-type(1) > picture:nth-of-type(1) > img:nth-of-type(1)","image":"https://static.wixstatic.com/media/89a094_25f419cec7f14c61b292351fbe74981a~mv2.png/v1/fill/w_319,h_192,fp_0.50_0.50,q_95,enc_avif,quality_auto/89a094_25f419cec7f14c61b292351fbe74981a~mv2.png"},{"selector":"[id=\"item-wrapper-88e30d3d-0947-4055-9a01-bd1939fa53d9\"] > div:nth-of-type(1) > picture:nth-of-type(1) > img:nth-of-type(1)","image":"https://static.wixstatic.com/media/89a094_bcc05c3be731477faf5b5af7c8f5517d~mv2.png/v1/fill/w_318,h_191,fp_0.50_0.50,q_95,enc_avif,quality_auto/89a094_bcc05c3be731477faf5b5af7c8f5517d~mv2.png"}]: {"mediaKind":"img","baseColor":"rgba(0, 0, 0, 0)","backgroundImage":"none","backgroundSize":"cover","backgroundPosition":"50% 50%","observation":"no-additional-layer-observed","layers":[]} In this captured state, render these media without an added darkening layer. This applies only to these media/selector pairs, not to other carousel slides or states.

## 1. Site Info

SITE_TYPE: Corporate B2B fintech / banking software platform (Finpace, "AI-First Banking Software")
HTML_LANG: en

## 2. Color Token Mapping

```
---DESIGN_MD_START---
## Visual Theme
Clean, minimal white and light-grey B2B fintech site with bold black grotesque headlines, a vivid mint-aqua (#61FFDA) accent used for CTA blocks, quote marks and soft blurred glow shapes, plus one near-black quote band.

## Colors
- background: hsl(0 0% 100%)
- foreground: hsl(0 0% 0%)
- muted-foreground: hsl(0 2% 20%)
- border: hsl(0 3% 91%)
- surface: hsl(0 0% 97%)
- primary: hsl(0 0% 0%)
- primary-foreground: hsl(0 0% 100%)
- primary-hover: hsl(0 0% 0%)
- secondary: hsl(167 100% 69%)
- secondary-foreground: hsl(0 0% 0%)
- secondary-hover: hsl(167 100% 59%)
- dark-background: hsl(0 0% 13%)
- dark-foreground: hsl(0 0% 100%)
- dark-muted-foreground: hsl(0 0% 70%)
- dark-border: hsl(0 0% 20%)
- accent: hsl(167 100% 69%)

Additional notes on color use:
- Primary buttons ("Talk to us" in hero and in the Let's Chat band, "Talk to us" on a mint background) are solid black (rgb 0,0,0) with white text and a 9px solid black border, square corners (0 radius). "Get your copy" is the mint button (hsl(167 100% 69%)) with black text and square corners.
- Hero heading color is hsl(0 0% 9%) (rgb 23,23,23). Retail-banking-style list text is hsl(0 1% 20%) (rgb 40,38,38 / 52,51,51). Body paragraph text is pure black.
- Section backgrounds in order: white (header, hero, list, logos, overview), hsl(0 0% 97%) light grey (platform sections with the three illustrated blocks and the Halcyon intro), white (One platform for modern finance, tabs), hsl(0 0% 13%) dark (mission quote, quote mark in mint hsl(167 100% 69%)), white (whitepaper, What's new), mint hsl(167 100% 69%) (Let's Chat), white (footer).
- Tab pill group: container hsl(0 0% 94%) with 20px radius; active tab is white with a 60px radius pill; inactive tabs are transparent on the grey.
- Hero has a blurred mint radial glow (about 300px, centered behind the headline), mint at roughly 60-70% opacity fading to transparent.
- News cards: white background with a 1px border rgba(232,230,230,0.75), no radius, and a mint gradient thumbnail.
- Subscribe button: transparent with a 2px solid black border, black text, square corners; the email input has only a black bottom border.

## Page Background
solid — hsl(0 0% 100%)

## Typography

- Heading font: not detected — use `inter`
- Body font: SYSTEM FONT "Arial" — set `font-family: Arial, Helvetica, sans-serif` DIRECTLY in global.css. It is web-safe: NO @font-face, and do NOT substitute a self-hosted font (e.g. inter) — that would change the typeface. Use the exact source size/weight.

Exact extracted sizes (do not invent responsive upsizing):
- Nav links: 18px, weight 400, no text transform, text color black (do NOT use the default browser link blue rgb(0,0,238)), nav bar white, sticky, full width, link pitch about 108px, centered group. The logo is a 123×44 image.
- Hero h1: 75px / 82.5px line-height, weight 700, color hsl(0 0% 9%), centered, heavy grotesque style (Inter-like, heavy weight).
- Hero paragraph: 18px / 27px, letter-spacing 0.9px, black, centered.
- Big list items (Retail banking, Super app platform, Loan origination, etc.): 40px / 64px, color hsl(0 1% 20%), medium-semibold grotesque, in 2 columns.
- Overview eyebrow label: 20px / 30px, letter-spacing 1px.
- Section h3 headings (e.g. "Finpace supports institutions...", "One platform. Every financial product."): 35px / 49px, black, geometric display sans (Futura-like, bold) in the first group of sections; "Halcyon...", the quote, the whitepaper title and "What's new?" use a heavy Inter-like grotesque at 35px / 49px.
- Sub-card headings (Neobanks, Microfinance): 27px / 37.8px.
- Body paragraphs in feature sections: 18px / 28.8px, black.
- Halcyon section eyebrow ("Embrace the New Era"): 19px / 28.5px, letter-spacing 0.95px. Halcyon body: 18px / 27px, letter-spacing 0.9px.
- Tab labels: 16px, letter-spacing 0.8px. Tab content title "Loan Origination": 40px / 64px bold; subtitle 25px / 40px; body 18px / 27px with 0.9px tracking; bullets 18px with bold lead-in text.
- Mission quote: 35px / 49px, white, bold; the large quote mark is 250px in mint (italic/oblique thin style).
- "Start building for what's next" eyebrow: 19px; the whitepaper body: 18px / 27px, tracking 0.9px.
- Button labels: 20px, letter-spacing 2px, bold grotesque.
- News card titles: 22px / 30.8px, black, medium weight.
- "Let's Chat": 55px / 88px, black, heavy; body 20px / 32px, semibold, centered.
- Footer column headings (UAE, KENYA, ETHIOPIA, Hot Links, The Legal Bits, Subscribe to newsletter): 20px / 30px, letter-spacing 1px, heavy weight. Footer addresses: 16px / 24px, tracking 0.8px. Footer links: 14px / 21px, tracking 0.7px. Copyright: 15px / 22.5px, tracking 0.75px. Subscribe label/input text: 14px Georgia-style serif for "Email *"; button text 16px light sans.

## Components
- Buttons: Rectangular, 0 border radius. Primary black solid with white 20px bold label, letter-spacing 2px, 9px solid black border (so the total height is about 32px+ with generous horizontal padding, about 114×32 at the 1132px-wide crop scale). Secondary mint solid "Get your copy" with black text, same shape. Tab pills are fully rounded (60px). "Read More" is a transparent 1px white-outline button (not visible in the default state). Hover states: the black buttons keep their black fill with white label; the white-fill outlined variants are blue-bordered (rgb 29,103,205) with dark text.
- Cards: Flat white cards with a 1px light-grey border (rgba(232,230,230,0.75)), no radius, no shadow; the thumbnail sits on top (mint gradient with dark title text), the title below in 22px. Three in a row, each about 188px wide at the crop scale, with a gap of about 6px. Gallery items zoom slightly on hover (scale 1.1). Illustrations are rendered with no darkening overlay.
---DESIGN_MD_END---
```
## Element inventory (extracted — reproduce ALL of these)

Machine-generated from the capture, not prose. Every icon listed below is
present in the source and in that section's ported `html` in
`index.sections.json`. Render each one: copy its `<svg>` from the ported
markup verbatim (keeping its `viewBox` and path data), size it to the
measured box, and paint it with the captured fill — `fill="none"` on an
icon that has a fill leaves it invisible. If a section below lists icons
and your component has none, the component is incomplete.

### Site header / navigation (port into Navigation.astro)
- `viewBox="0 0 16 11"` — 10x10px, fill `rgb(0, 0, 0)` — inline affordance (arrow/chevron)
### AI-driven financial services are just beginning.
- `viewBox="0 0 60 60"` — size not captured, fill `rgb(255, 255, 255)`
### (unnamed section)
- `viewBox="0 0 60 60"` — size not captured, fill `rgb(255, 255, 255)`
### The agentic bank: How conversational interfaces are replacing legacy UX
- `viewBox="0 0 60 60"` — size not captured, fill `rgb(255, 255, 255)`
### (unnamed section)
- `viewBox="0 0 60 60"` — size not captured, fill `rgb(255, 255, 255)`
