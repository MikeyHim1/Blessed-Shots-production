# Blessed Shots Production (BSP) Curated Marketplace

A full-stack digital marketplace for premium creative content where creators submit work for moderation before publication, viewers discover curated content, and administrators manage approvals, users, and platform operations.

This project is being built as a production-oriented MVP with a strong focus on clean architecture, role-based access control, and scalable backend design.

---

## Project Goal

The goal of this project is to build a secure content marketplace that solves three core problems:

- give creators a platform to monetize premium content
- maintain content quality through an approval workflow
- provide viewers with a curated catalogue instead of an open marketplace

Unlike traditional content platforms, every creator and every piece of content passes through an administrative review process before publication.

---

## Features

### Authentication

- Firebase Authentication
- Email & Password
- Google Sign-In
- Backend user synchronization

---

### Role-Based Access Control

Three application roles:

- Viewer
- Creator
- Administrator

Access to every protected endpoint is enforced through middleware.

---

### Creator Workflow

Users can:

- apply to become creators
- wait for administrator approval
- upload content
- save drafts
- submit content for review

Administrators approve creator applications before upload permissions are granted.

---

### Content Workflow

```
Draft
    │
    ▼
Pending Review
    │
    ▼
Published
```

or

```
Draft
    │
    ▼
Pending Review
    │
    ▼
Rejected
```

Only administrators can publish content.

---

### Administration

Current administrator functionality includes:

- Creator approvals
- Content moderation
- User management
- Platform KPI dashboard

---

## Tech Stack

### Frontend

- React
- Vite
- React Router

### Backend

- Node.js
- Express
- Prisma ORM

### Database

- PostgreSQL

### Authentication

- Firebase Authentication

### Infrastructure

- Railway
- Vercel
- Vimeo

---

## Architecture

The backend follows a layered architecture.

```
Routes
    │
Controllers
    │
Services
    │
Prisma ORM
    │
PostgreSQL
```

Business logic lives inside services rather than controllers, keeping controllers thin and improving maintainability.

---

## Current Progress

Implemented:

- Authentication
- User synchronization
- RBAC
- Creator onboarding
- Content moderation workflow
- Public catalogue API
- Admin APIs
- Prisma schema
- PostgreSQL integration
- Creator dashboard
- Admin moderation interface
- Public catalogue frontend
- 
Currently in progress:

- Vimeo Video Playback
- Creator Analytics

Planned:

- Payments
- Revenue sharing
- Purchase history
- Creator payouts

---

## What I Learned

Building this project has strengthened my understanding of:

- designing REST APIs
- Prisma data modelling
- PostgreSQL relationships
- middleware architecture
- authentication with Firebase
- role-based access control
- separating controllers from business logic
- building maintainable backend services

One of the biggest lessons has been resisting the urge to build features too early. Instead, I focused on establishing secure authentication, authorization, and content workflows before introducing payments.

---

## Running the Project

Backend

```bash
npm install
npx prisma migrate dev
npx prisma generate
node server.js
```

Frontend

```bash
npm install
npm run dev
```

---

## Next Milestones

- Payment integration
- Revenue split
- Viewer purchases
- Creator earnings
- Production deployment

---

## Author

Christopher Karanja

Software Developer

LinkedIn: https://www.linkedin.com/in/karanja-ng-ang-a-sd/
