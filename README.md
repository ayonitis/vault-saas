# Vault

**One workspace. Every project. Your entire team.**

Vault is a frontend demo of an all-in-one project and team management workspace for startups and small businesses. It brings project planning, task assignments, deadlines, and progress into one interface.

[Open the live Vault demo](https://vault-saas-nine.vercel.app/) — no account required.

## Screenshots

Screenshots of the public site and demo workspace will be added here.

## Features

| Area | What you can do |
| --- | --- |
| Workspace dashboard | Review project progress, overdue tasks, weekly completions, and work assigned to the demo profile. |
| Projects | Create, edit, archive, search, and filter projects. Review task completion and assigned team members. |
| Tasks | Create and edit tasks, assign team members, set priorities and due dates, and complete or reopen work. |
| Kanban board | Move tasks between To do, In progress, and Done by dragging cards or using their status controls. |
| Team | Browse the member directory, save demo invitations, change demo roles, and remove members while preserving historical assignments. |
| Calendar | View project deadlines and task due dates by month, week, or agenda. Open the matching project row or task editor. |
| Notifications | Filter the demo inbox, mark notifications as read or unread, and clear local history. |
| Profile and workspace settings | Edit the demo profile and workspace details. The workspace role is read-only in profile settings. |
| Preferences | Choose the date format and first day of the week. The preferred landing page is saved for future use. |
| Demo plan selection | Compare Free, Pro, and Business, then confirm a simulated plan change. All demo tools remain available across plans. |
| Public website | Explore a responsive product overview, workspace preview, plan summaries, and FAQ. |

## Technology stack

These are the dependency ranges declared in [package.json](package.json).

| Technology | Version |
| --- | --- |
| Next.js (App Router) | `^16.4.6` |
| React and React DOM | `^19.3.1` |
| TypeScript | `^6.0.3` |
| Tailwind CSS | `^4.3.5` |
| Lucide React | `^1.84.0` |

## Project structure

| Path | Purpose |
| --- | --- |
| [`src/app/page.tsx`](src/app/page.tsx) | Public marketing homepage |
| [`src/app/app/`](src/app/app/) | Workspace routes and shared application layout |
| [`src/components/`](src/components/) | UI components for the public site and workspace |
| [`src/lib/`](src/lib/) | Data models, sample records, and browser storage |
| [`src/styles/`](src/styles/) | Global styles and design tokens |
| [`public/brand/`](public/brand/) | Vault logo assets |
| [`docs/`](docs/) | [Product brief](docs/PRODUCT_BRIEF.md), [brand guidelines](docs/BRAND_GUIDELINES.md), and [design system](docs/DESIGN_SYSTEM.md) |

## Getting started

You’ll need Node.js **20.9 or later** and npm. Git is required to clone the repository.

Clone [ayonitis/vault-saas](https://github.com/ayonitis/vault-saas) or use an existing local copy.

```bash
git clone https://github.com/ayonitis/vault-saas.git
cd vault-saas
```

From the project root, install the locked dependencies and start the development server.

```bash
npm ci
npm run dev
```

Open `http://localhost:3000` for the public site or `http://localhost:3000/app` for the workspace.

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Generate Next.js route types and check TypeScript |
| `npm run build` | Create a production build |
| `npm start` | Serve the production build locally after building |

## Demo limitations

- The app starts with sample records and saves changes in browser local storage. Workspace data stays with that browser and origin. Multiple users do not share synchronized records.
- Authentication and a backend are outside the current demo. Demo roles do not enforce access permissions.
- Invitations and notifications are in-app demonstrations. They send no email or push notifications.
- Plan changes are simulated. They do not create subscriptions or process payments. Pricing, usage limits, and paid entitlements are undecided.

## Roadmap

Potential next steps include a backend and database, authentication and multi-user workspaces, real-time collaboration, subscription and payment integration, and workflow automation and third-party integrations.

## License

No license has been specified yet.
