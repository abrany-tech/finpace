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