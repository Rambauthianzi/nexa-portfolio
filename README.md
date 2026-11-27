# Alex Carter Studio · Nexa

An interactive React portfolio built around the Nexa canvas from the supplied brief. The hero supports editable type, accent swatches, a pointer-tracking character, and design tools. The rest of the portfolio includes three concept projects, a canvas guide, and a project-brief builder.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

```sh
npm run typecheck
npm run build
npm run preview
```

The production build is a static site in `dist/`.

## Customize

- `src/App.tsx` contains the studio identity, navigation, and hero props.
- `components/ui/nexa-canvas-hero.tsx` contains the reusable canvas.
- `src/projects.ts` contains the project case studies. The demo includes illustrative projects and figures.
- `src/character.ts` contains the eye geometry and references the WebP files supplied with the brief.
- `src/index.css` defines Tailwind CSS v4 tokens and portfolio styles. The shadcn configuration uses `components/ui` for reusable components and `lib/utils.ts` for `cn`. The shadcn CLI can add components using the checked-in `components.json`.

The contact section copies or downloads a project brief from the visitor’s device. To receive enquiries directly, configure a real studio contact destination.
