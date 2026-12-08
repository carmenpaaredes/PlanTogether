# PlanTogether 📅
 
**PlanTogether** is a web application that combines public plan discovery with collaborative private plan organization. It allows users to discover activities in one place, create plans with friends, invite participants, and coordinate essential details.
 
This project is developed as part of the course **PV247 - TypeScript Full-Stack Web Development**.
 
🌐 **Live app:** https://plan-together-khaki.vercel.app
 
---
 
## 🚀 Overview & Goals
 
The platform addresses the issue of fragmented event planning across scattered chat messages by providing a centralized space to see what is happening, who is joining, and when/where to meet.
 
### Target Users & Roles
 
- **Visitor:** Can view the landing page and the details of public plans.
- **Registered User:** Can create plans, join or leave eligible plans, and manage their own plans.
- **Plan Owner:** Can edit or cancel their own plan.
 
---
 
## ✨ MVP Features (In Scope)
 
- 🔐 **Authentication:** Account registration, login, and logout using Better Auth.
- 📍 **Public Plan Catalogue:** Plan list and detail page (stored in our database with seeded sample plans).
- 📝 **Plan Management:** Create plans with title, description, date/time, location, visibility (public or private) and activities. Owners can edit or delete their plans.
- 👥 **Participation:** Join or leave public plans; the participant list is updated after each action.
- 🔗 **Private Plans:** Access via a unique share code that only the owner can see.
- 📱 **Design & Validation:** Responsive layout, empty states, input validation with Zod, and authorization handling in server actions.
 
> **Out of Scope for MVP:** External event APIs, ticket sales and payments, real-time chat, notifications, maps/geolocation, calendar synchronization, and recommendation algorithms.
 
---
 
## 🛠️ Tech Stack
 
- **Framework:** [Next.js](https://nextjs.org/) with TypeScript and React (App Router, server and client components, server actions).
- **Styling:** Tailwind CSS.
- **Authentication:** Better Auth (email and password).
- **Validation:** Zod.
- **Database & ORM:** SQLite / libSQL managed with Drizzle ORM, hosted on Turso.
- **Hosting:** Vercel.
- **Source Control:** Git & GitHub.
 
---
 
## 🗄️ Data Model
 
The main database schema consists of the following entities:
 
- **User:** `id`, `name`, `email`.
- **Plan:** `id`, `title`, `description`, `startsAt`, `endsAt`, `location`, `visibility`, `ownerId`, `shareToken`.
- **Activity:** `id`, `title`, `startsAt`, `planId`
- **Participant:** `userId`, `planId` (with unique constraint).
 
---
 
## 🗺️ Application Routes
 
- `/` – Landing page and main navigation.
- `/(auth)/login` & `/(auth)/register` – Authentication routes.
- `/(plans)/manage` – Dashboard: owned plans, joined plans, and plans to join (also with a share code).
- `/(plans)/create` – Create a new plan with activities.
- `/(plans)/[id]` – View plan details.
- `/(plans)/[id]/edit` – Edit a plan and its activities (owner only).
 
---
 
## ⚙️ Running Locally
 
1. Install dependencies:
 
```bash
npm install
```
 
2. Create a `.env` file in the project root:
 
```
DATABASE_URL=file:dev.db
BETTER_AUTH_SECRET=any-long-random-string
```
 
3. Start the development server:
 
```bash
npm run dev
```
 
4. Open http://localhost:3000
 
**Test accounts:** `carmen@muni.cz` / `carmen`, `elias@muni.cz` / `elias`, `marina@muni.cz` / `marina`.
 
For production (Vercel), the environment variables are `DATABASE_URL` and `DATABASE_AUTH_TOKEN` (Turso), `BETTER_AUTH_SECRET` and `BETTER_AUTH_URL`.
 
---
 
## ⚠️ Known Limitations
 
- Only the plan owner can edit a plan and its activities; participants can join and leave, but not edit.
- Private plans can only be joined with their share code; there is no invitation by email.
- The participant list is not updated in real time for other users; it refreshes when the page reloads.
 
---
 
## 🗓️ Milestones
 
- [x] **November 6:** Agree on scope and submit specification for review.
- [x] **November 17-18 (Progress Review):** GitHub repository initialized, Next.js app running, initial data model configured, and basic navigation with at least one working user flow.
- [x] **December 8-9 (Final Presentation):** Working MVP, core flows tested, README updated with setup instructions and known limitations.