Created 17 December 2026. Working brief for the Finpace redesign; the visual direction and draft copy below are proposals for the first design iteration.

# Purpose

Make Finpace easier for institutional buyers to understand: what the platform provides, how it fits their architecture, and why it is relevant to their market. Start with the homepage and a reusable design system, then extend the direction across product, audience and editorial templates.

# Audience and positioning

The existing site addresses banks, credit unions, lenders, wealth managers and microfinance institutions. Its regional emphasis is Africa and the Middle East. The redesign should help commercial buyers understand the proposition while giving technology teams a clear path to architecture and developer material.

Use a confident, precise voice. Explain the business capability before technical detail. Treat AI as a capability that supports specific workflows and governance. Use verified product screens and documented examples; any new metrics, client logos, certifications and performance claims need evidence before publication.

# Starting visual direction

Build from the current Finpace identity: white, near-black and mint. The current CSS uses mint `#61ffdd` and Inter. These are starting assets, not a final brand decision.

Use generous spacing, strong typography, large purposeful product visuals and a consistent grid. Prefer a clear institutional presentation over decorative interface elements. Use mint for emphasis with dark text, dark primary buttons with white text, and visible keyboard focus. Keep body text at least 16 px; target 18 px for long desktop sections. Respect reduced-motion preferences.

# Homepage content sequence

1. Hero: what Finpace helps an institution build or modernise, plus a clear contact action and a platform link.
2. Evidence: verified customers, partner relationships or relevant delivery examples, with accurate labels.
3. Platform overview: core, digital channels, integrations and AI orchestration explained together.
4. Use cases: a concise route into the most relevant solutions and audiences.
5. Product experience: real screens or a purpose-built architectural visual that explains the system.
6. Delivery and control: how implementation, integration and ongoing change are handled, using confirmed facts.
7. Insights: selected articles and the existing agentic banking whitepaper.
8. Contact: a clear next step with the existing enquiry destination.

# First homepage copy exploration

**Eyebrow**

Banking technology for Africa and the Middle East

**Headline**

Modern banking. Built around your institution.

**Supporting copy**

Finpace brings core banking, digital channels and AI orchestration together to help financial institutions launch new services and modernise their operations.

**Primary action**

Talk to us. Destination: `/contact`.

**Secondary action**

Explore the platform. Destination: `/halcyon`.

This is draft copy for design exploration, not published messaging.

# Reusable components

Navigation and mobile menu; primary and secondary buttons; hero; feature rows; product and architecture visuals; solution links; evidence strip; resource cards; forms and their validation/sending/success/error states; final contact section; footer. Design components in context before documenting their reusable variants.

# Responsive and accessibility checks

Review at approximately 390 px, 768 px and 1440 px, and at intermediate widths. Use one H1 per page with a coherent H2/H3 hierarchy. Confirm keyboard operation, touch targets, visible focus, contrast, readable line lengths, alt text and non-motion alternatives. Mobile layouts should reorganise content rather than shrink the desktop layout.

# Open creative decisions

The first iteration should resolve the main buyer priority, the balance between platform and AI storytelling, the preferred imagery direction, and how far the brand may evolve. No reference website or fixed launch date has been specified.

# Source baseline

[Current website](https://www.finpace.tech/) · [Homepage components](https://github.com/abrany-tech/finpace/tree/main/src/components/home) · [Current design tokens](https://github.com/abrany-tech/finpace/blob/main/src/styles/global.css)

The baseline homepage was inspected in Chrome on 17 December 2026. The repo source was read at commit `186e381b5634092eeca74adda2a4d3249df57d6d`.