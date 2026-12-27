# Website workflow preferences

The owner requests a quick visual-detail review after every website change.

- Review visible wording and typos; typography, tracking, line-height and wrapping; spacing and grouping; baselines, edges and numeric alignment; icon meaning, shape, weight and placement; contrast and interaction states; image proportions and crops; and desktop/mobile fit.
- Use the practical checklist in [docs/VISUAL_DETAIL_REVIEW.md](docs/VISUAL_DETAIL_REVIEW.md) and preserve the owner's preferences in [docs/WEBSITE_DESIGN_MASTER_PROMPT.md](docs/WEBSITE_DESIGN_MASTER_PROMPT.md).
- Scale verification to the change. A small shadow adjustment needs a quick rendered check; a shared stylesheet or component change needs representative pages, narrow mobile, and relevant expanded states. Do not blindly rerun every check for an unrelated small edit.
- Check actual viewport dimensions when testing responsiveness. Do not report a viewport as tested unless it really applied.
- Fix concrete issues found within the authorized scope. Keep the existing ministry identity, meaningful copy, real financial figures, consent choices and integrations intact.
- Keep work local unless the owner explicitly requests publication. A request to publish the latest version authorizes that release, not automatic publication of all future edits.
- Before publication, prepare a reviewable release, run relevant checks and preserve a recoverable checkpoint. After publication, verify the live version and affected pages/assets.
- Do not send campaigns, create real subscribers, submit payments, change DNS, or enable paid services as part of a visual review.
