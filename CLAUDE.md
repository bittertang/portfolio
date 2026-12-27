# Ivy Tang portfolio

## Stack

- React 19 with Vite, in plain JavaScript (`.jsx`, no TypeScript)
- React Router 7, with routes in `src/App.jsx`
- Tailwind CSS v4, configured in `src/index.css` with `@theme` (there is no `tailwind.config.js`)
- oxlint for linting
- PostHog, Microsoft Clarity and Vercel Analytics

Commands: `npm run dev`, `npm run build`, `npm run lint`. There is no test suite.

## Rules

- **Use tokens.** Style new work with the tokens below. No one-off hex colors, pixel values or arbitrary classes like `p-[10px]`. If a value is missing, ask before adding a token.
- **Reuse components.** Check `src/components/ui` before building anything new. Extend a component there rather than making a near copy.
- **Stage files by name.** Never run `git add .`, `git add -A` or `git commit -a`. There are untracked media and font files that must stay out of commits.

## Old and new styles

The site is moving to a new design system. The home page (`src/pages/HomePage.jsx`) and the Zoom case study (`src/pages/ZoomCaseStudy.jsx`) use it already. Older pages (CaseStudy, About, Playground, and `Home.jsx`, the shell for the last two) still use the original styles: Apfel Grotezk, `--color-page`, `--color-body`, and Tailwind's default spacing and text sizes. Don't rename or overwrite those tokens while a page still uses them.

Design source: [Figma, Design System page](https://www.figma.com/design/1LugGS43mbPW6sxpWXDMFw/Portfolio?node-id=682-2)

## Tokens

All defined in `src/index.css`.

**Color:** `bg`, `bg-inverse`, `surface`, `border`, `text-heading`, `text-body`, `text-inverse`

These read as `bg-bg`, `border-border`, `text-text-heading` and so on. `text-body` on its own is the old gray; the new body color is `text-text-body`.

**Type:** one class sets font, size, line height and weight. Add color separately, e.g. `type-body text-text-body`.

| Class | Style |
|---|---|
| `type-display` | IM FELL DW Pica 24 |
| `type-lead` | IM FELL DW Pica 24 |
| `type-callout` | IM FELL DW Pica 24 |
| `type-caption` | IM FELL DW Pica 20 |
| `type-label` | IM FELL DW Pica 12 |
| `type-body` | Inter 14 |
| `type-body-small` | Inter 12 |
| `type-body-strong` | Inter 14, medium |
| `type-eyebrow` | IBM Plex Mono 12, uppercase |

**Fonts:** `font-fell`, `font-inter`, `font-plex-mono`. Self-hosted in `public/fonts`, Latin characters only, no italics.

**Spacing:** `space-4`, `space-8`, `space-12`, `space-16`, `space-20`, `space-24`, `space-32`, `space-40`. The number is pixels, so `p-space-16` is 16px. Tailwind's own `p-4` is also 16px; use the `space-*` version.

**Layout:** `margin-desktop` (40px), `margin-mobile` (20px), `gutter` (20px), `section-gap` (80px), e.g. `px-margin-mobile md:px-margin-desktop`

**Widths:** `max-w-reading` (720px), `max-w-callout` (480px), `max-w-content` (904px), `w-sidebar` (256px), `w-avatar` (40px)

**Image ratios:** `aspect-card-pair`, `aspect-card-stacked`, `aspect-card-small`, `aspect-card-half`, `aspect-image-block`, `aspect-avatar`

**Other:** `grid-cols-card` (ProjectCard's two images), `focus-ring` and `focus-ring-inset` (keyboard focus outline)

## Components

In `src/components/ui`. Content comes in as props, and components fill the width of their container. See them all at `/preview`, which isn't linked from the site.

| Component | Props | Notes |
|---|---|---|
| `NavLink` | `to` or `href`, `end`, `children` | `href` is for outside links. Darker on hover and on the current page |
| `WorkRow` | `to`, `number`, `title`, `active`, `onActivate`, `revealDelay` | Follow the last row with a `Divider`. `onActivate` runs on hover and keyboard focus. `active` adds a dot. `revealDelay` blurs the text in on load |
| `Divider` | none | |
| `ProjectCard` | `to`, `title`, `meta`, `largeImage`, `smallImage`, `revealDelay` | Images are `{ src, alt }`, or `{ video, poster, alt }` for a video; placeholder if left out. `smallImage` can be an array of two, stacked in the right column. They lighten on hover. Stacks below `md`. In a container with a set height, the images get shorter (cropped) to fit |
| `BlurIn` | `delay`, `as`, `className`, `children` | Text that blurs in on page load. `delay` is in milliseconds; without it there is no effect. `as` sets the HTML tag |
| `SectionBlock` | `id`, `eyebrow`, `heading`, `body`, `theme`, `headingLevel` | On desktop the eyebrow is on top, with the heading on the left and the body on the right. `theme` is `light` or `dark`. Put dark ones in a padded `bg-bg-inverse` section |
| `WordReveal` | `as`, `className`, `children` | Text that blurs in word by word when it first scrolls into view. Plain text only. Used by `HowMightWe` and `Callout` |
| `Callout` | `children`, `attribution`, `reveal` | Stats and quotes; add `attribution` for quotes. `reveal` blurs the text in on scroll |
| `HowMightWe` | `children` | The centered "How might we" statement. Plain text only. Blurs in word by word when it first scrolls into view |
| `CopyText` | `children` | Inline text, such as an email address, that copies itself when clicked |
| `ImageBlock` | `image`, `video`, `poster`, `alt`, `label`, `framed` | Placeholder without media. Videos autoplay muted, with a pause button on hover. From `md` up, media lightens on hover, and clicking it opens it enlarged in a `MediaDialog` |
| `MediaDialog` | `image`, `video`, `poster`, `alt`, `onClose` | Full-window view of one image or video. Used by `ImageBlock`; use that rather than this directly |
| `VideoPlayer` | `src`, `poster`, `alt`, `className`, `videoClassName` | Used by `ImageBlock` and `ProjectCard`; use those rather than this directly |
| `MetaRow` | `label`, `value` | Pass an array for several lines. Follow the last row with a `Divider` |
| `Lesson` | `title`, `children` | `title` is optional |
| `CaseStudyNav` | `items`, `activeId` | `items` is `[{ id, label }]`. Get `activeId` from `src/hooks/useActiveSection.js` |
| `ImpactCard` | `icon`, `children` | Icons are in `src/assets/icons`. Wrap key numbers in `<strong>` |

## Case studies

Redesigned case studies use `src/components/CaseStudyLayout.jsx`, which has the top nav, hero, side nav and content column. Each one gets its own page in `src/pages` with only its text and images, and its own route in `src/App.jsx` above `/work/:slug`.

When you add or change a component, update `src/pages/Preview.jsx` and this table, and check it at 390px and 1280px wide.
