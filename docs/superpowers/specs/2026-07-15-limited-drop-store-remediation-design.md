# Limited Drop Store Frontend Remediation Design

## Goal

Refine the completed Trendy Blind Box prototype into a portfolio-ready limited-drop collectible store without rewriting the application or changing its business rules.

The final experience should make the collectible brand and current featured series the first visual signal, while retaining the scanability, price clarity, inventory clarity, and conversion discipline of a real ecommerce product.

## Approved Direction

Use a 70/30 combination of two directions:

- 70% limited-drop campaign: original product imagery, launch atmosphere, strong series identity, and open editorial spacing.
- 30% boutique collectible store: clear prices, stock, release status, product choices, and purchase actions.

The resulting design language is named **Limited Drop Store**.

The experience must remain a multi-page product prototype. It must not become a standalone marketing landing page, a game interface, or a generic ecommerce catalog.

## Brand And Palette

Use a colorful hero system inside a bright neutral framework.

- Bright warm-neutral surfaces provide reading space for product and transaction information, but do not cover the entire page.
- Ink is used for primary text, navigation, and selected structural lines instead of large dark page bands.
- Violet, cyan, and pink form the largest color field in featured product imagery and establish the first impression.
- Cyan identifies online opening and related interactive actions.
- Pink identifies releases, limited status, and rarity messaging.
- Yellow identifies price, inventory highlights, and key numeric values.
- Violet identifies secret styles and the broader brand atmosphere.
- Pale cyan, pale pink, and pale yellow section backgrounds create rhythm without turning every section into a framed card.
- Individual series retain their own theme colors instead of receiving one identical gradient.

Black outlines and hard shadows remain recognizable brand elements, but are reserved for featured objects, primary actions, and selected states. Ordinary sections and product rows use fine borders or no border.

## Visual Assets

Create a small, coherent local bitmap asset set for the core `cyber-street` series:

- A landscape launch image for the home hero.
- A product lineup or pack-shot image for the series detail page.
- A sealed-package image for the online opening and sealed purchase experiences.

The images should show inspectable blind-box products and packaging rather than atmospheric backgrounds alone. They must use the approved violet, cyan, pink, and yellow palette, contain no third-party IP, and contain no embedded marketing text that duplicates HTML content.

Assets must live in the repository and must not depend on remote image URLs. Each rendered image has descriptive alternative text, a stable aspect ratio, and a CSS theme-color fallback so a failed image never leaves a blank primary surface.

Other series continue using the existing theme color and initials system during this pass. This limits asset inconsistency and keeps the remediation focused.

## Global Navigation

### Desktop

- Keep the brand on the left.
- Reduce the portfolio demo session to a compact secondary status label.
- Retain all existing navigation destinations and route types.
- Reduce navigation border and shadow intensity so the header does not compete with featured product imagery.
- Preserve clear active and keyboard-focus states.

### Mobile

- Replace the wrapped 2-by-3 header button matrix with a fixed bottom navigation.
- Include Home, Series, Cabinet, Orders, and Rewards in the bottom navigation.
- Keep Admin Console accessible from a compact settings control in the top header.
- Use Lucide icons and short visible labels for all bottom navigation items.
- Give each bottom navigation target at least 48 pixels of touch height.
- Account for device safe-area insets and add enough page-bottom padding to prevent content or actions from being covered.

The route model and navigation behavior remain unchanged.

## Home Page

The home page is the primary portfolio and brand surface.

### Hero

- Use the core series landscape asset as the main visual field.
- Make the featured series name the primary heading.
- Move the existing portfolio and gameplay explanation into concise supporting copy.
- Keep the portfolio demo nature visible as a secondary label instead of the main product claim.
- Provide one primary action for online opening and one secondary action for browsing all series.
- Show release status, single-box price, and style count in one compact commerce row.
- Size the hero so a hint of the next section remains visible on desktop and mobile.

### Content Hierarchy

Reduce the current repeated card sections to three distinct bands:

1. Featured releases: a small set of representative hot and new series with prices and direct detail actions.
2. Gameplay loop: a compact connected sequence explaining purchase, opening, cabinet, exchange, shipping, and rewards.
3. Series recommendations: a restrained catalog selection that links to the full series page.

Hot, new, and recommended content must not repeat the same visual treatment or show an unnecessarily large number of cards. The home page should feel curated rather than exhaustive.

## Series Detail Page

- Present the local product lineup image and series information as one launch-detail composition.
- Keep sealed purchase and online opening as separate, clearly labeled actions.
- Group price, sealed stock, online pool, style count, and collection progress into one scannable commerce region.
- Present the series explanation as supporting content rather than another dominant card.
- Restyle the style catalog as a numbered collectible directory.
- Use rarity color, numbering, and surface treatment locally instead of applying a heavy outline and shadow to every style.
- Preserve all existing data sources, inventory calculations, progress calculations, and routes.

## Online Opening Page

- Use the local sealed-package image as the primary stage object.
- Keep quantity selection and the payment/opening action in one concentrated control area.
- Make the online opening action the only high-emphasis action in that area.
- Keep probability disclosure and online opening rules fully visible below the primary operation region.
- Preserve the current result dialog, reveal modes, collection insertion, and continued-opening flow.
- Increase the sense of reveal through a short, purposeful product animation rather than decorative looping motion.

## Sealed Purchase Page

- Use the sealed-package asset and emphasize that the physical blind box remains unopened and unknown.
- Group stock, quantity, subtotal, and confirmation in a compact purchase summary.
- Keep confirmation as the single primary purchase action.
- Do not add an online-opening cross-sell that competes with the current purchase path.
- Preserve order creation, modal behavior, and order-center navigation.

## Secondary Product Pages

Cabinet, Exchange, Orders, Rewards, and Admin Console inherit the revised palette, typography, navigation, button hierarchy, and reduced card chrome.

These pages remain product tools:

- Cabinet keeps ownership, shipping, and exchange actions easy to scan.
- Exchange keeps material and target selection explicit.
- Orders retains dense filters and readable status history.
- Rewards retains progress and preview behavior.
- Admin Console remains a restrained capability preview.

No secondary page receives a landing-page hero or decorative visual experiment that reduces task clarity.

## Motion And Carousel

- Increase the home carousel interval from 2 seconds to approximately 5 seconds.
- Add a visible pause/play control with an accessible label.
- Pause automatic movement while hovered or keyboard-focused.
- Stop automatic movement when `prefers-reduced-motion: reduce` is active.
- Remove the continuously drifting page background.
- Keep motion for product reveal, button feedback, and short content transitions only.
- Avoid layout-shifting animation and preserve stable component dimensions.

## Accessibility And Responsive Behavior

- Keep ordinary action targets at least 44 pixels high and primary mobile navigation targets at least 48 pixels high.
- Preserve visible `:focus-visible` states for navigation, buttons, quantity controls, and dialog actions.
- Give carousel controls and state clear accessible names.
- Ensure disabled actions remain understandable from adjacent text and state labels.
- Keep dialogs horizontally contained and vertically scrollable on short mobile viewports.
- Ensure images have descriptive alternative text and fixed aspect ratios.
- Prevent horizontal overflow at 320, 390, 467, 768, 1024, and 1440 pixel widths.
- Maintain readable contrast for text, state labels, and controls against their actual backgrounds.
- Do not rely on color alone for rarity, selected state, order status, or progress.

## Architecture And Scope

Primary implementation files:

- `src/App.tsx`
- `src/styles.css`
- `src/pages/HomePage.tsx`
- `src/pages/SeriesDetailPage.tsx`
- `src/pages/OpenBoxPage.tsx`
- `src/pages/SealedPurchasePage.tsx`
- `src/App.test.tsx`
- A small local asset directory under `src/assets/`

A lightweight presentational component may be added if it unifies image loading, alternative text, fallback color, and stable aspect ratio. It must not own store state or business logic.

The remediation must not:

- Change route types or destination behavior.
- Modify inventory, exchange, reward, shipping, or order rules.
- Change the mock data schema.
- Introduce authentication, payment, backend APIs, or remote asset dependencies.
- Introduce shadcn/ui or another UI framework.
- Add a dependency unless the existing React, CSS, and Lucide stack cannot satisfy a verified requirement.
- Delete existing tests to make validation pass.
- Change the GitHub Pages `build:pages` contract.

## Testing Strategy

Use test-first changes for behavior updates:

- Update or add tests for the approximately 5-second carousel interval.
- Add tests for pause/play behavior and accessible control names.
- Add tests that the five consumer destinations remain in navigation and Admin Console remains reachable.
- Preserve existing purchase, opening, cabinet, exchange, shipping, order, and reward flow coverage.

Visual and responsive behavior is verified in a real browser at desktop and mobile widths. Browser checks cover Home, Series Detail, Online Opening, Sealed Purchase, Cabinet, Orders, and the opening result dialog.

Required final commands:

```bash
pnpm run test
pnpm run build
pnpm run build:pages
```

TypeScript type checking is included by the build scripts and must complete without errors.

## Success Criteria

- The featured collectible series is the first-viewport signal.
- The home page feels like a colorful limited-drop collectible store rather than a generic dashboard or monochrome boutique.
- Portfolio-demo messaging remains present but secondary to the product.
- Key opening and purchase actions are visually obvious.
- Product imagery shows actual original collectibles and packaging.
- Series detail and online opening feel specific to collecting and unboxing.
- Mobile navigation no longer forms a wrapped header matrix.
- No tested viewport has horizontal overflow, overlap, clipped text, hidden actions, or content covered by the bottom navigation.
- Color, borders, shadows, and cards are more disciplined than the current implementation.
- Existing business flows remain functional.
- Tests, production build, and GitHub Pages build pass.
