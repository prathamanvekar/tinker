# Tinker visual system

Preserve the landing composition, left-sidebar workspace, project tabs, chat context pane and lesson interactions. Navigation uses full-width active rows, grouped project links and persistent utility controls. Mobile uses an accessible sliding sidebar, including Escape dismissal.

Use neutral surfaces with a restrained slate accent. Light: background #fafafa, surface #ffffff, ink #242427, muted #64646e, accent #52516d. Dark: background #1b1b1f, surface #222227, ink #e9e9ee, muted #aeaeb9, accent #b9b4dc. Colors are tokens in apps/web/src/tokens.css. No green accent or gradients.

Self-hosted DM Sans for interface text, 14px body, 13px controls, 32px page headings, 21px section headings, 15px subheadings; weight 500 for hierarchy. Monospace is reserved for code and output. Panels use subtle borders, 7-10px corner radii, and consistent spacing.

Theme initializes before React renders, persists per browser, and synchronizes controls and tabs. Respect reduced motion. Page navigation uses a short subtle transition, while chat avoids replaying transitions during updates.

Use direct descriptive copy. Landing headline: Understand as you build. Verify migration compatibility. Display prose uses hyphens instead of em dashes; code content is preserved exactly. Chat uses GFM tables and scrollable code, with literal whitespace for user input. Compatibility explanation context is expandable and retains the original request.

Pages, shell, message rendering, theme state, lesson content and lesson interactions have separate modules. Backend source and contracts are outside this revision.

## Repository planner refinement

Use an open workspace with fewer enclosing borders. Light surfaces use #f6f7fa with #315d9c blue accents; dark surfaces use #1c2129 with #95b6eb accents. User chat messages fit content up to 55% width (90% on mobile), with an auto-growing rounded composer and a labelled Ask/Build popover. Diagnostics default to hidden; inline invitations replace the context pane. Compatibility discovery, planning, evidence and graph rendering are separate concerns; inferred evidence never appears as an executed pass.
