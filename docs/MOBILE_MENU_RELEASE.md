# Full-screen mobile menu release

Replaces the small mobile navigation dropdown with the owner-approved full-screen menu. The mirrored coastal photograph and contact links appear before the textured forest-green navigation. Menu options use Anton and align to the right. Contact details include the supplied phone number, email, Instagram and Facebook; the Give action has hover, focus and pressed feedback.

The top name, prototype note and local photo editor are omitted from the production menu. Existing desktop navigation, giving integrations, newsletters, consent choices and promotion timing remain intact. Native dialog behavior supports Escape, focus containment, returning focus to the trigger, internal scrolling, and reduced-motion preferences. Existing navigation remains a fallback without dialog support or JavaScript.

Validated the integrated menu at 320, 390 and 820 CSS pixels and desktop navigation at 1440 pixels. Checked real menu routes, the home-page anchor, contact destinations, focus wrapping, Escape and close, the photo, full-width fit and absence of local editor controls. No calls, messages, subscriptions or payments were submitted.

The built package passed checks for all 13 public pages, versioned shared assets, menu destinations, contact details, photo inclusion and canonical domain. The existing automated suite passed 73 of 74 tests: its HTTP test encounters a pre-existing source canonical-origin mismatch (source robots.txt still names the old pages.dev origin while SITE_ORIGIN names sentwithlogan.com). Built robots.txt and sitemap.xml are verified to use sentwithlogan.com; this release does not change that unrelated source behavior.

Both editorial.css and motion.js receive content-versioned URLs in generated HTML to avoid stale browser caches. Rollback checkpoint: d1542d1.
