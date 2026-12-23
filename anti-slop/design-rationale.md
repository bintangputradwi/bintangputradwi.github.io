# Design rationale

## Current direction, 23 December 2026

The owner requested a more engaging appearance and chose a dark theme with a strong accent. Reading this as a personal developer portfolio for recruiters and hiring teams, using charcoal surfaces, lime accents, large sans-serif identity type, and varied section compositions. Dials: **ENERGY 3 / RHYTHM 3 / MOTION 1**.

| Decision | Reason |
| --- | --- |
| Charcoal as the default | Directly follows the owner's selected dark direction; a working light toggle preserves visitor choice. Saved theme preferences remain respected. |
| Lime on the name, primary action, current role, and contact heading | Establishes the portfolio's visual identity and highlights the information recruiters should notice first. Following the owner's feedback, contact uses a charcoal panel with lime restricted to heading text and interaction feedback. |
| Warm light mode with an olive accent | Preserves the same identity with readable contrast when visitors choose the light theme. |
| Large DM Sans name in two lines | Makes the owner's full identity the opening focal point. The existing local variable font stays readable without third-party font requests or a decorative terminal aesthetic. |
| Compact text wordmark | Keeps the full desktop navigation comfortable; the accessible name still contains the owner's full name. No separate logo asset was generated. |
| Current Colliers internship panel | Replaces the generic statement with a concrete current role, using the supplied CV and current experience record. |
| Work history in dated rows | Makes chronology and duties easier to scan than equally weighted columns, with the current role highlighted. |
| Two-column skill groups | Lets recruiters compare capabilities while wrapping naturally into one column on mobile. Learning labels remain explicit. |
| Featured academic project followed by numbered project rows | Gives the academic final project priority while keeping four text-only projects easy to compare. Numbers are list indices, not performance claims. |
| Bounded charcoal contact panel | Keeps email and profile actions grouped while matching the page's existing surfaces. The owner found a full lime background too bright; standard foreground colors and a subtle border retain readable separation. |
| Corners of 4px, 6px, and 10–12px | Distinguishes technology labels, controls, and larger panels without pill-shaped surfaces. |
| 160ms hover feedback, reduced-motion override | Confirms that controls are interactive without scroll choreography, looping effects, or entrance animation. |
| Different section structures and spacing | Separates introduction, chronology, skills, projects, education, and contact according to their content rather than repeating a card template. |

Existing download, menu, section-navigation, dialog, filter, contact, and theme behavior is retained. No screenshots, new illustration assets, decorative grids, glows, gradients, fake testimonials, invented availability claims, or additional credentials were introduced.

## Previous direction, historical

Reading this as a personal developer portfolio for recruiters and hiring teams, using an editorial layout, restrained color, and deliberate type hierarchy. Dials: **ENERGY 2 / RHYTHM 2 / MOTION 1**.

The user supplied the direction: professional, clearly structured, restrained, responsive, and without invented credentials. `.codex/skills/DESIGN.md` was read first; it is empty. The user chose antislop during implementation and again in the final audit. All four requested skills were read. The companion skills were found in the existing local anti-slop marketplace checkout.

| Decision | Reason |
| --- | --- |
| Warm off-white with deep green text | Keeps long-form portfolio content readable while avoiding a stark software dashboard treatment. |
| Clay accent | Gives the second line of the full name and the primary action a focal point; it is not applied to every icon, row, or border. |
| DM Sans with a Georgia serif accent | DM Sans provides clear body copy; the restrained serif treatment makes the name and key headings feel personal. |
| Self-hosted Latin variable font | Uses one compact font file without requesting a third-party font service. |
| Narrow control radii, square content surfaces | Distinguishes controls from sections without making the whole page a collection of rounded cards. |
| Large name and concise professional role | Establishes identity and purpose immediately, without inventing a headshot or professional history. |
| Hero background note | Lets a recruiter scan the supplied education and interests separately from the introduction. |
| Numbered section labels | Helps identify the portfolio’s sequence; these numbers are an index, not performance statistics. |
| Split about layout, skill rows, a featured project, and education record | Each section follows its actual content rather than repeating a card grid. |
| One featured project and three supporting projects | The academic final project receives the wide layout; the other supplied applications follow in a two-column grid on desktop and a single column on mobile. |
| Text-only project presentation | The owner requested no project images; titles, descriptions, technologies, and detail controls provide the hierarchy without image placeholders. |
| Lucide icons | Required by the user; download, navigation, email, repository, career profile, and education icons describe their functions. Brand logos are not reconstructed. |
| Direction arrows only on navigation and project details | Indicates scrolling or opening details; CV uses a download symbol instead. |
| Local theme preference | Supports visitor preference while retaining verified contrast in both themes. |
| 150ms color feedback and smooth section navigation | Confirms interaction without entrance animations, loops, or decorative movement; reduced motion disables both. |
| 600px, 900px, and 1100px layout changes | Skill rows gain columns when readable, major sections split when space allows, and the full navigation appears only when it fits. |
| Locally bundled static data | No loading requests or backend are needed for portfolio content; filters have an explicit empty state. |

No gradients, decorative background grids, glows, fake terminals, stock avatars, testimonials, statistics, or invented portfolio links were added. No asset generation or remote publishing was necessary.
