# Vault Product Brief

Phase 1 · Task 1

## Product identity and positioning

| Decision | Direction |
| --- | --- |
| Product | Vault |
| Category | Project management and team collaboration SaaS |
| Target customers | Startups and small businesses |
| Primary users | Workspace owners, project managers, and team members |
| Business model | Freemium subscription |
| Development approach | Build the frontend MVP first, then integrate a real backend |

> Everything your team needs to move work forward.

Vault helps small teams plan projects, organize tasks, collaborate with teammates, and track progress from one workspace. It gives small businesses a straightforward, professional way to organize their work and see what needs attention.

## Customer problems

- Work is scattered across spreadsheets, messaging apps, and documents.
- Teams struggle to keep track of responsibilities and deadlines.
- Project progress is difficult to monitor.
- Managers lack a central overview of team activity.
- Small businesses need organized workflows they can adopt and manage easily.

## Target personas

| Persona | Role in Vault |
| --- | --- |
| Workspace Owner | Creates the workspace, manages projects, and invites team members. |
| Project Manager | Organizes tasks, assigns responsibilities, and tracks project progress. |
| Team Member | Views assigned work, updates task status, and collaborates with teammates. |

## MVP feature scope

### Essential MVP

- Dashboard
- Workspace management interface
- Project creation and management
- Task creation and management
- Kanban board
- Task list view
- Team member management interface
- Search and filters
- Notification interface
- Profile and workspace settings

### Important additions

- Calendar
- Analytics
- Activity history
- Task comments
- File attachment interface
- Team workload overview

### Future expansion

- Real-time collaboration
- Advanced reporting
- Workflow automation
- Third-party integrations
- AI-powered task assistance
- Mobile application

## Business model

Vault will use a freemium subscription model. The proposed tiers define the intended audience and level of capability.

| Plan | Proposed scope |
| --- | --- |
| Free | Basic project and task management with usage limits. |
| Pro | Advanced productivity features and increased limits. |
| Business | Support for larger teams, advanced permissions, and reporting. |

Prices, usage limits, and which features each paid plan includes are open decisions. The frontend MVP will simulate plan selection and restrictions without processing payments or billing subscriptions.

## Technical direction

The proposed frontend stack is Next.js, React, TypeScript, Tailwind CSS, and Lucide icons. The frontend MVP will use sample data and browser persistence where appropriate.

A future backend will provide authentication, a database, APIs, secure multi-user workspace support, and integration for real subscriptions and payments. Backend service selection is deferred.

## Product principles

- **Simple and intuitive.** Make everyday actions easy to find and complete.
- **Professional and trustworthy.** Use clear language and make product behavior predictable.
- **Consistent.** Reuse interaction patterns across views and settings.
- **Useful.** Prioritize capabilities that help teams plan, coordinate, and track work.
- **Responsive.** Support desktop, tablet, and mobile layouts.
- **Scalable.** Structure the frontend so it can grow and connect to a backend later.

## Initial frontend MVP exclusions

- Real authentication
- Secure multi-user collaboration
- Actual payment processing
- Real subscription billing
- Production customer data storage
