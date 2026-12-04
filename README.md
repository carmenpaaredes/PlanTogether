# PlanTogether 📅

**PlanTogether** is a web application that combines public plan discovery with collaborative private plan organization. It allows users to discover activities in one place, create plans with friends, invite participants, and coordinate essential details.

This project is developed as part of the course **PV247 - TypeScript Full-Stack Web Development**.

---

## 🚀 Overview & Goals

The platform addresses the issue of fragmented event planning across scattered chat messages by providing a centralized space to see what is happening, who is joining, and when/where to meet.

### Target Users & Roles

- **Visitor:** Can browse public plans and view their details.
- **Registered User:** Can create plans, join or leave eligible plans, and manage their own plans.
- **Plan Owner:** Can edit or cancel their own plan.

---

## ✨ MVP Features (In Scope)

- 🔐 **Authentication:** Account registration, login, and logout using an established authentication solution.
- 📍 **Public Plan Catalogue:** Plan list and detail page (stored in our database with seeded sample plans initially).
- 📝 **Plan Management:** Create plans with title, description, date/time, location, and visibility (public or private). Owners can edit or delete their plans.
- 👥 **Participation:** Join or leave public plans with real-time updates to the participant list.
- 🔗 **Private Plans:** Access via unique shareable link.
- 📱 **Design & Validation:** Responsive layout, empty states, input validation, and authorization handling.

> **Out of Scope for MVP:** External event APIs, ticket sales and payments, real-time chat, notifications, maps/geolocation, calendar synchronization, and recommendation algorithms.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) with TypeScript and React (App Router).
- **Styling:** Tailwind CSS.
- **Database & ORM:** SQLite database managed with Drizzle ORM.
- **Source Control:** Git & GitHub.

---

## 🗄️ Initial Data Model

The main database schema consists of the following entities:

- **User:** `id`, `name`, `email`.
- **Plan:** `id`, `title`, `description`, `startsAt`, `endsAt`, `location`, `visibility`, `ownerId`, `shareToken`.
- **Activity:** `id`, `title`, `startsAt`, `planId`
- **Participant:** `userId`, `planId` (with unique constraint).

---

## 🗺️ Application Routes

- `/` – Landing page and main navigation.
- `/(auth)/login` & `/(auth)/register` – Authentication routes.
- `/(plans)/create` – Create a new plan.
- `/(plans)/discover` – Discober public plans.
- `/(plans)/manage` – Manage owned and joined plans.
- `/(plans)/[id]` – View plan details.
- `/(plans)/[id]/add` – Add activities to plan.

---

## 🗓️ Milestones

- [x] **November 6:** Agree on scope and submit specification for review.
- [ ] **November 17-18 (Progress Review):** GitHub repository initialized, Next.js app running, initial data model configured, and basic navigation with at least one working user flow.
- [ ] **December 8-9 (Final Presentation):** Working MVP, core flows tested, README updated with setup instructions, screenshots, and known limitations.
