# Mise: free restaurant website template for React, Next.js, Vue and HTML

[![Mise demo: Home](media/mise.jpg)](https://motionmart.store/p/mise/mise-home)

Mise is a free restaurant website template, MIT licensed. Five complete pages: Home, Menu, Reserve, The room and Visit. It comes in React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion, with no dependencies.

**[Open the live demo](https://motionmart.store/p/mise)**

A complete five-page website template for a seasonal tasting-menu restaurant with 28 seats on a Copenhagen canal. Food photography is the layout: on the home page one dish, shot from above, fills two thirds of the screen and tonight’s seven courses are set beside it in a fine serif; scroll and the evening moves course by course as the photograph cross-fades to the next plate and its line lights. Reserve is the working heart: choose guests, night and sitting, and a lit plan of the room seats you at a real table, two-tops by the window, four-tops in the middle, six stools at the counter by the pass, with tables that slide together when a party needs them, while the bill works out menu, wine or juice pairing, VAT and the no-show deposit. The menu page holds four seasonal menus with producers, pairings and an allergen tool that shows what the kitchen changes for you; The room has the plan, the team and private hire; Visit turns your booking into an evening timed course by course, with directions. Linen and ink with a lingonberry accent, a designed dark theme, Ibarra Real Nova and Tenor Sans served with the kit, real photographs from Unsplash, no dependencies, keyboard ready, reduced motion.

## Pages

| Page | What it does |
|---|---|
| [Home](https://motionmart.store/p/mise/mise-home) | One dish shot from above fills two thirds of the screen beside tonight’s menu; scroll and the photograph cross-fades course by course as each line lights. |
| [Menu](https://motionmart.store/p/mise/mise-menu) | Four seasonal menus with producers and pairings, and an allergen tool that marks every course you cannot eat and shows what the kitchen serves instead. |
| [Reserve](https://motionmart.store/p/mise/mise-reserve) | Guests, night and sitting against 28 real seats: a lit plan of the room seats you, tables slide together when the party needs them, and the bill works out pairing, VAT and the deposit. |
| [The room](https://motionmart.store/p/mise/mise-room) | The room as a lit plan you can explore table by table, the kitchen and the people who run it, and how to take the whole room. |
| [Visit](https://motionmart.store/p/mise/mise-visit) | Your booking turned into the evening, timed course by course from the sitting you chose, with how to find the door on the canal. |

Each one has its own live demo on the store; click its name.

## Use it

Every page is one framework-free core file plus a thin wrapper, so all versions look and move the same.
Pick your framework folder, then the page folder, and copy its files into your project.

| Folder | Setup |
|---|---|
| `react/` React (TypeScript) | Copy both files into your components folder. No packages to install. |
| `next/` Next.js (App Router) | Put both component files in components/. The page imports it from a Server Component. |
| `vue/` Vue 3 | Copy both files into your components folder. No packages to install. |
| `html/` HTML/CSS/JS | Save both files side by side and serve the folder, for example with npx serve. No build step. |
| `tailwind/` Tailwind CSS v4 | Copy the files, and import the .css file once after tailwindcss in your global CSS. |
| `motion/` Motion | Copy the files into one folder, then npm i motion. |

Or let the shadcn CLI copy the React files for you, one page at a time or all 5 at once:

```bash
npx shadcn@latest add https://motionmart.store/r/mise-home.json
npx motionmart add mise
```

### With an AI coding agent

Claude Code can add Mise for you. Connect the Motionmart server once:

```bash
claude mcp add --transport http --scope user motionmart https://motionmart.store/mcp
```

Then ask: "Add the Motionmart Mise pages to this project." Cursor and other agents: [setup for each one](https://motionmart.store/connect).

## Colour

The default accent is `#9e2b3a`. Set `--mise-accent` (and `--mise-ink` for text on the accent) on any parent element to recolour it:

```css
.my-app {
  --mise-accent: #c0661c;
}
```

## Questions

### Does this restaurant template have table booking?

It has the whole booking page: guests, night and sitting against a plan of 28 seats, with tables that slide together for larger parties. It runs in the browser with sample data; connect the form to your own booking service.

### Can guests filter the menu by allergen?

Yes. The menu page marks every course a guest cannot eat and shows what the kitchen serves instead.

### Does Mise work with Next.js and Vue?

Yes. The same design is here for React, Next.js, TypeScript, Vue 3, HTML/CSS/JS, Tailwind CSS and Motion. The `next/` files already have `'use client'` at the top.

### Do I have to install a package?

No. You copy the files into your project and they are yours to edit. Only the Motion version uses a package, `motion`.

### Can I use Mise in commercial and client work?

Yes. The licence is MIT: use it, change it and ship it. Keep the copyright notice in the files.

## Other free website templates

- [Halo](https://github.com/HubbaishRana/halo-portfolio-website-template): portfolio website template
- [Vow](https://github.com/HubbaishRana/vow-wedding-website-template): wedding planner and photographer website template
- [Negative](https://github.com/HubbaishRana/negative-photography-portfolio-website): photography portfolio website template
- [Morrow](https://github.com/HubbaishRana/morrow-design-studio-website-template): design studio website template
- [Studio](https://github.com/HubbaishRana/studio-website-template): agency and freelancer website template
- [Feedline](https://github.com/HubbaishRana/feedline-social-media-agency-website): social media agency website template
- [Signpost](https://github.com/HubbaishRana/signpost-link-in-bio-template): link-in-bio page template
- [Prism](https://github.com/HubbaishRana/prism-3d-landing-page): 3D landing page template

All of them in one place: [motionmart-free](https://github.com/HubbaishRana/motionmart-free).

## License

MIT. Use, change and share it in personal and commercial projects, including client work. Keep the copyright notice.

## More

Mise is one of the packs on **[Motionmart](https://motionmart.store)**: animated component packs, 3D landing pages, website templates and app UI kits in React, Next.js, Vue, HTML, Tailwind and Motion.
