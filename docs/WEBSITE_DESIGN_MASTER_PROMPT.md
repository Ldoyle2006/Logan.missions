# Website design preferences and reusable prompt

Prepared from Logan's design decisions in this project. This is a design brief, not a claim that every preference has been experimentally validated.

## Personal preferences

- Authentic, personal, editorial, photography-led design with clear purpose.
- Warm cream/parchment backgrounds, forest green used selectively, comfortable contrast.
- Real photographs, intentional crops and varied editorial arrangements. A subtle grain texture is welcome when appropriate.
- Strong, readable headings. The current opening headline uses Anton as a close match to a bold condensed reference. DM Sans is the current body font.
- Spacious but useful layouts: avoid both visual clutter and empty space that needlessly separates related content.
- Small, purposeful interactions; restrained rounding, borders and shadows. Gentle corner rounding is welcome where it helps the composition.
- A wide header attached to the top, rounded bottom corners, subtle shadow and translucent background with opaque text and controls.
- A visible primary action. The current site uses Give plus a labeled Menu, supplemented by homepage category links.
- Clear grouping; latest content visible and older newsletters inside a labeled archive.
- Visitors retain control. Promotions should be dismissible and must not stack over consent or interrupt critical tasks.
- Plain, specific writing that preserves the owner's voice and actual facts.

## Explicit dislikes and removals

- Arrows added to every button or link.
- Excessive eyebrow text: small decorative labels above headings.
- Italics in main headlines and Instrument fonts. Avoid decorative or overly rounded headline fonts unless explicitly requested.
- Invented two-, three- or four-word slogans, fragments, and generic inspirational filler.
- Overly bright white backgrounds; an entire website dominated by dark green.
- Repetitive identical rounded cards, heavy shadows, unnecessary gradients, glass effects, excessive pill shapes and competing accent colors.
- Rigid or poorly cropped hero photos, tiny subjects, unnecessary foreground and overhead space.
- Giant headings that overwhelm the page, excessive parallax, scroll delays, and animation everywhere.
- Stock or AI-generated photographs replacing the owner's existing imagery without permission.
- Invented statistics, testimonials, financial needs, or affiliations. For this site, YWAM belongs in historical accounts where accurate, not as a current affiliation.
- Automatic deployment while changes are being reviewed locally.

## Evidence and limits

- Experimental research found that lower visual complexity and greater familiarity of website structure improved first-impression aesthetic ratings. This does not prove conversion, comprehension or long-term trust: https://research.google/pubs/the-role-of-visual-complexity-and-prototypicality-regarding-first-impression-of-websites-working-towards-understanding-aesthetic-judgments/
- Familiar, visible cues reduce reliance on recall: https://www.nngroup.com/articles/recognition-and-recall/
- Hidden navigation can make destinations harder to discover. Treat the current Menu preference as a tradeoff, not a universal usability improvement: https://www.nngroup.com/articles/hamburger-menus/
- Repeated or badly timed overlays interrupt tasks. A 25-second promotional delay is the owner's chosen starting point, not an established optimum: https://www.nngroup.com/articles/popups/
- WCAG 2.2 AA requires at least 4.5:1 contrast for ordinary text and 3:1 for qualifying large text, subject to the standard's exceptions: https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html
- Prefer generous controls around 44 by 44 CSS pixels for this audience; do not misstate this preference as the WCAG 2.2 AA minimum. AA target-size minimum is 24 by 24 CSS pixels or qualifying spacing/exceptions: https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
- Respect reduced-motion preferences and avoid unnecessary movement: https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions

## Copy-ready master prompt

Act as a senior frontend developer and UX designer using established usability research, accessibility standards and the actual needs of this website's audience.

Project: [website/business name and purpose]
Audience: [who visits, their needs, accessibility considerations and technical confidence]
Primary visitor task: [what visitors most need to accomplish]
Primary business/owner goal: [the meaningful outcome]
Existing website/repository: [URL/path]
Brand assets and references: [photography, colors, fonts and references]
Scope: [new website or refinements to the existing design]

Begin by inspecting the existing content, components, responsive behavior and integrations. Preserve working functionality and the owner's voice. Build upon successful existing elements. Create a recoverable checkpoint before substantial changes. Use available context before asking questions; ask only about missing facts that materially affect the result.

DESIGN FOR UNDERSTANDING

Make it easy to identify who the site represents, what it offers and what to do next. Establish hierarchy through size, spacing, contrast, placement and grouping. Keep related information close together. Use familiar navigation and descriptive labels. Make one primary action clear within each decision context; add secondary actions only where useful. Provide alternatives when important destinations are hidden behind a menu. Explain any tradeoff between the owner's visual preferences and task usability.

VISUAL DIRECTION

Create a personal, intentional, photography-led editorial design suited to this brand. Prefer warm, comfortable backgrounds and a restrained palette unless the project calls for another direction. Use real brand photography where available, purposeful crops and varied image proportions. Vary section composition according to its content. Use cards only when their contents form a useful group or destination. Keep rounding, shadows, borders, texture and transparency restrained. Transparency and text-over-photo treatments must remain readable over the actual content beneath them. References communicate qualities, not layouts to copy.

TYPOGRAPHY AND COPY

Use a small, coherent type system with readable body copy, comfortable line spacing and headings proportionate to their content. Choose distinctive display typography only where it suits the brand and remains legible. Preserve meaningful content and edit for clarity. Write complete, natural sentences and specific headings. Use action labels that explain their result.

Avoid decorative eyebrow labels over every section, italic main headlines, Instrument fonts, arrows on every button, exaggerated heading sizes, invented short slogans, generic inspirational fragments and marketing filler. Avoid repeating identical cards, excessive pills, heavy shadows, gratuitous gradients, glass effects and decorative animation. Do not invent testimonials, statistics, affiliations, urgency or financial claims.

INTERACTION AND ACCESSIBILITY

Aim for WCAG 2.2 AA. Check text contrast, visible keyboard focus, semantic structure, form labels, meaningful image alternatives, zoom/reflow and keyboard operation. Prefer generously sized controls, around 44 by 44 CSS pixels where practical. Support reduced motion. Make hover effects subtle and provide keyboard and touch equivalents. Show understandable loading, success and error states; preserve user input on errors. Avoid scroll hijacking and motion that delays access to content.

Respect visitor control. Promotions must be easy to dismiss, must not stack over consent or other dialogs, and must not interrupt payment or form completion. Define their delay and frequency deliberately. Treat popup timing and visual treatments as hypotheses to evaluate, not scientifically proven conversion techniques. Preserve consent and privacy choices. Never use guilt, fabricated scarcity or manipulative defaults.

EVIDENCE AND VALIDATION

Distinguish research-backed principles, accessibility requirements, design conventions, personal preferences and untested hypotheses. Cite reliable primary sources when making research claims. Do not claim that a particular color, font, layout or delay guarantees trust or conversions. Do not treat click heatmaps as eye-tracking data.

Check desktop, tablet and mobile layouts, navigation, forms, primary actions, image loading and performance. Where possible, observe representative visitors attempting realistic tasks. Evaluate task completion, confusion, errors and perceived ease alongside conversion data. Report what was actually tested and what remains uncertain. Prioritize evidence from this audience over generic design formulas.

DELIVERY

Implement the agreed scope locally and make the result reviewable. Briefly explain the major decisions and their practical tradeoffs. Preserve integrations, security and privacy. Do not publish, deploy, change DNS or enable paid services unless I explicitly request it for this work.

Optional style preset for Logan's current missions website: cream #EAE5D8, parchment #E6DFD0, ivory #F0ECE2, forest-green accents; DM Sans body; bold condensed opening headline; authentic outreach photographs with subtle grain; a wide, top-attached translucent header with softly rounded bottom corners and a light shadow. Keep Give visible with a labeled Menu and supporting category links. Show the T-shirt announcement after 25 seconds, once per browser, after consent is resolved, without changing the analytics prompt. Keep Georgia and Arial for email newsletters. These are project-specific choices, not requirements for every future website.
