# Visual detail references and local review

## Four guides reviewed

These are specific design guidelines, not proof that copying their visual style will improve this website. Their platform-specific dimensions and fonts should not replace Logan's brand or user preferences.

### Typography

[Material Design: applying type](https://m3.material.io/styles/typography/applying-type)

Use distinct roles for display text, headings, titles, body copy and controls. For web interfaces, inspect line-height, font metrics, bounding boxes and padding together: geometric centering can still look unbalanced. Check readable line spacing and avoid decorative faces for long text. Use tabular figures for comparable numeric values. Material's suggested ratios are starting points; assess the actual typeface, content and viewport rather than applying them mechanically.

### Proximity

[Nielsen Norman Group: proximity principle](https://www.nngroup.com/articles/gestalt-proximity/)

Spacing communicates relationships. Keep labels close to their fields and actions close to the content they affect. Allow a larger gap between separate groups. Responsive stacking can accidentally break these relationships, so review the reading order and distances again on mobile. Decorative similarity cannot compensate for misleading grouping. Important alternatives must remain near the decisions they belong to.

### Spacing

[Atlassian: spacing](https://atlassian.design/foundations/spacing)

Use a small reusable scale for internal padding, component gaps and section spacing. Atlassian uses an eight-pixel base with fractional and larger values; it is a convention, not a universal law. Repeated elements need a stable rhythm, while deliberate larger gaps establish hierarchy. Optical adjustment matters: visually heavy or asymmetric elements can need different spacing despite identical bounding boxes.

### Iconography

[Atlassian: iconography](https://atlassian.design/foundations/iconography)

Prefer familiar symbols with clear labels. Remove icons that add clutter without meaning. Match stroke treatment, visual weight and color across a set, and inspect optical balance rather than merely equal dimensions. Tiny icons can lose legibility. Atlassian's exact icon grid, stroke width, cap style and sizes belong to its system; adopt a coherent system appropriate to this site rather than treating those values as mandatory.

## Review passes for this website and future comparisons

1. Read every visible word first: spelling, punctuation, amount, date, button wording and truncation. Do not let visual styling distract from an actual typo.
2. Inspect hierarchy and grouping: title versus supporting text, label versus input, primary versus secondary actions, and expanded content versus its trigger.
3. Compare typography: actual rendered font, weight, case, tracking, line-height, baseline, line breaks and numeric alignment.
4. Compare geometry: edges, padding, icon-to-label gap, target dimensions, repeated spacing, borders, corner treatment and shadow direction/offset.
5. Compare icons: symbol meaning, shape, stroke, visual center, size, color, relationship to text and target area.
6. Inspect photographs: undistorted proportions, effective resolution at displayed size, crop and focal point. Intentional cropping is different from stretching.
7. Check states: hover, keyboard focus, selected, disabled, loading, error, success, open disclosure and dialog. Check foreground against the actual state background.
8. Repeat across desktop, tablet and narrow mobile. Check wrapping, horizontal overflow and whether related items remain grouped.
9. State uncertainty honestly. Do not substitute a guess for a verified measurement, and do not treat the visual game as a substitute for usability tests with visitors.

## Local fixes during this review

- Matched the Giving page's mobile wordmark and globe sizes to the other pages, removing an inconsistent wrap and header height.
- Brought school-giving and donation-step button labels to the site's 15px control size.
- Removed the donation step's old raised shadow and jumping hover treatment.
- Increased the custom donation input from approximately 23px to 44px tall and corrected a specificity conflict that laid out its dollar sign and field as a grid rather than one row.
- Increased newsletter preview disclosures from approximately 35px to at least 48px, with 15px text and vertically centered plus/minus marks.
- Applied tabular numeric figures to budgets, school funding totals, shop prices and donation amounts; kept budget values together and aligned amount/label baselines.
- Centered shop action labels after their decorative arrows had been removed.
- Standardized the newsletter and school-giving action labels to sentence case.
- Replaced a leftover dark payment-panel gradient and heavy shadow with the site's light surface. This resolves dark heading/summary text appearing on the old dark background.

All changes remain local. No payment, subscriber creation, campaign send or production deployment was performed.

## Verification completed

- Reviewed all 13 public pages at confirmed viewport widths of 320, 390, 820 and 1440 CSS pixels, totaling 52 page/viewport combinations. No horizontal page overflow was detected. Examined representative screenshots as well as rendered DOM measurements; this was not a screenshot comparison for every state.
- Corrected custom amount field measures 44px tall; the dollar sign and field now remain in one row.
- Newsletter preview disclosure measures 48px tall with 15px text and a centered single plus/minus visual mark.
- Mobile Giving wordmark now uses the same 18px text and 34px globe as other pages (16px text at the narrowest breakpoint).
- Donation action text measures 15px and its old raised shadow is gone. The expanded payment panel now uses a light surface with readable dark heading and summary text.
- Menu opens with Enter, fits the mobile viewport and closes with Escape with focus returned to the trigger.
- Shop action text is centered, 15px, in 46px-high controls.
- Local T-shirt preview fits a 390px viewport, loads its product image and retains a 44px close button. The actual 25-second production-path delay remains unchanged by this review.
- All 19 existing focused newsletter and Cloudflare proxy tests passed after updating the existing label assertion to allow sentence case.

One attempted responsive sweep did not actually change an older user-owned tab's width; those repeated measurements were discarded. The final 52 checks used a dedicated controlled preview and asserted its actual innerWidth before recording each result.

## Scope and limitations

The review covers public pages and their representative expanded states, not a complete accessibility certification or a payment-provider integration audit. Local payment setup can report unavailable; no credentials were changed. Preserve historical newsletter wording and actual financial figures. Do not force every section onto a rigid eight-pixel grid or add arrows/icons for decoration.
