# Pokédex

A Pokédex web app built with React and TypeScript, using data from [PokéAPI](https://pokeapi.co). Browse every Pokémon with infinite scroll, search and filter the full list, and open a detail page with stats, description, habitat and evolution chain.

## Features

- **Infinite scroll**: the list loads more Pokémon as you scroll, using `IntersectionObserver`.
- **Search across all Pokémon**: debounced name search. It covers Pokémon that haven't been loaded into the list yet.
- **Filters and sorting**
  - Type: up to 2 at once, e.g. Fire + Flying
  - Generation: I–IX
  - Habitat and color
  - Sort by number or name, ascending or descending
- **Navigation that keeps your place**
  - Search and filters are stored in the URL, so links can be shared and still work after a reload.
  - Going back from a detail page restores your previous results and scroll position.
  - Clicking the Pokédex logo clears search and filters and scrolls to the top.
  - The logo, search bar and filters stay visible while scrolling.
- **Detail page**
  - Official artwork, number, types, height and weight
  - Description, habitat and base stats
  - Evolution chain. Each stage is clickable, and branching evolutions such as Eevee are supported.
- **Light and dark mode**: follows the system preference by default and remembers your choice.
- **Loading and error handling**: skeleton loaders, error messages with a retry button, and a 404 page.

## Tech Stack

- [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [React Router](https://reactrouter.com): routing
- [TanStack Query](https://tanstack.com/query): data fetching and caching
- [Tailwind CSS v4](https://tailwindcss.com) + [shadcn/ui](https://ui.shadcn.com) (Base UI): styling and UI components
- [lucide-react](https://lucide.dev): icons
- [Oxlint](https://oxc.rs): linting

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (LTS recommended)
- [pnpm](https://pnpm.io)

### Installation

```bash
git clone https://github.com/Athalhm/Pokedex.git
cd Pokedex
pnpm install
```

### Scripts

| Command        | Description                          |
| -------------- | ------------------------------------ |
| `pnpm dev`     | Start the development server         |
| `pnpm build`   | Type-check and build for production  |
| `pnpm preview` | Preview the production build locally |
| `pnpm lint`    | Run Oxlint                           |

## Project Structure

```
src/
├── api/            # PokéAPI client and fetch functions
├── assets/         # Images bundled with the app (logo)
├── components/     # App components (cards, filters, evolution chain, layout, ...)
│   └── ui/         # shadcn/ui base components
├── hooks/          # Data hooks (list, detail, species, filters) and UI hooks
├── lib/            # Helpers (formatting, filter options, evolution chain parsing)
├── pages/          # Home, Pokémon detail, and 404 pages
└── types/          # TypeScript types for PokéAPI responses
public/             # Static files (favicon)
```

## Data Source

All data comes from [PokéAPI](https://pokeapi.co). The app uses these endpoints:

| Endpoint                     | Used for                              |
| ---------------------------- | ------------------------------------- |
| `/pokemon`                   | List, full name index, detail         |
| `/pokemon-species/{id}`      | Description, habitat, evolution chain |
| `/evolution-chain/{id}`      | Evolution stages                      |
| `/type/{name}`               | Type filter                           |
| `/generation/{id}`           | Generation filter                     |
| `/pokemon-habitat/{name}`    | Habitat filter                        |
| `/pokemon-color/{name}`      | Color filter                          |

Notes:

- PokéAPI only has habitat data for Generation I–III Pokémon. Newer Pokémon don't appear in the habitat filter and show "Unknown" on the detail page.
- Alternate forms (Mega Evolutions, regional forms, etc.) appear in search and type filters. They don't appear in the generation, habitat or color filters, because PokéAPI lists only the base species there.

## Credits

- Data provided by [PokéAPI](https://pokeapi.co).
- Pokémon and Pokémon character names are trademarks of Nintendo, Game Freak and The Pokémon Company. This is a non-commercial learning project.
