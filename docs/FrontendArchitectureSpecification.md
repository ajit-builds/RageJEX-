# RageJEX Transit
# Frontend Architecture Specification (FAS)
Version: 1.0
Status: Approved
Scope: Admin Portal (Frontend Only)

---

# 1. Purpose

This document defines the frontend architecture for the RageJEX Transit Admin Portal.

The objective is to build a production-quality React frontend that is clean, modular, scalable, and maintainable.

The application is frontend-only.

No backend integration, authentication logic, databases, APIs, WebSockets, or AI services will be implemented in this phase.

All data must be mocked locally while maintaining an architecture that allows seamless backend integration in the future.

---

# 2. Project Scope

Only the following pages will be implemented.

Authentication

- Login
- OTP Verification

Admin Portal

- Dashboard
- Live Operations
- Fleet
- Routes

No additional pages should be created.

---

# 3. Technology Stack

Framework

- React 19
- Vite

Routing

- React Router DOM

Styling

- Tailwind CSS

Component Library

- shadcn/ui

Icons

- Lucide React

Charts

- Recharts

Maps

- Leaflet (Placeholder Map Component)

Language

- JavaScript (No TypeScript)

Package Manager

- npm

Linting

- ESLint

Formatting

- Prettier

---

---

# Source of Truth

The frontend has three authoritative sources.

1.

Frontend Architecture Specification

Defines how the project is structured.

2.

Figma Design

Defines how the application looks.

3.

Mock Data

Defines what information is displayed.

Generated code must never contradict these sources.

If a conflict exists,

Architecture takes precedence over implementation.

Design takes precedence over visual interpretation.

Mock data takes precedence over hardcoded values.

# 4. Design Principles

The frontend should follow these principles.

- Enterprise-first
- Minimal
- Functional
- Modular
- Component Driven
- Responsive
- Accessible
- Scalable

The design should resemble modern enterprise software rather than marketing websites.

Avoid decorative UI.

Prioritize usability over visual effects.

---

# 5. Architecture Philosophy

The application should follow a component-driven architecture.

Pages should never contain large amounts of JSX.

Each page should assemble reusable components.

Presentation components must never contain business logic.

Business logic should remain isolated from UI.

App.jsx should only configure routing.

---

# 6. Folder Structure

src/

    assets/

        images/
        icons/
        logos/

    components/

        common/

            Button/
            Badge/
            Avatar/
            Card/
            SearchBar/
            Input/
            StatusChip/
            Table/
            Pagination/
            Dropdown/
            Modal/
            Sidebar/
            Navbar/
            Tooltip/

        dashboard/

        liveOperations/

        fleet/

        routes/

        auth/

    layouts/

        DashboardLayout/
        AuthLayout/

    pages/

        Login/
        OTP/
        Dashboard/
        LiveOperations/
        Fleet/
        Routes/

    hooks/

    context/

    services/

    utils/

    constants/

    data/

        dashboard.js
        fleet.js
        routes.js
        alerts.js
        activityFeed.js
        recommendations.js

    styles/

    App.jsx

    main.jsx

---

# 7. Routing Structure

/

↓

Login

/otp

↓

OTP Verification

/dashboard

↓

Dashboard

/live-operations

↓

Live Operations

/fleet

↓

Fleet

/routes

↓

Routes

React Router must manage all navigation.

App.jsx must contain routing only.

---

# 8. Layout System

Only two layouts exist.

AuthLayout

Used by

- Login
- OTP

DashboardLayout

Used by

- Dashboard
- Live Operations
- Fleet
- Routes

DashboardLayout contains

- Sidebar
- Top Navigation
- Page Container

These components must never be duplicated.

---

# 9. Component Strategy

The frontend must follow reusable component architecture.

Repeated UI must become reusable components.

Examples

Correct

<KPICard />

Incorrect

Copying KPI cards multiple times.

Correct

<StatusChip />

Incorrect

Writing badge styles repeatedly.

Correct

<SearchBar />

Incorrect

Building search fields individually on each page.

---

# 10. Component Categories

Common Components

- Sidebar
- Navbar
- Button
- Card
- Badge
- Input
- SearchBar
- Dropdown
- StatusChip
- Avatar
- Table
- Pagination
- Tooltip
- Modal

Dashboard Components

- KPIRow
- KPICard
- OperationsMap
- RecommendationPanel
- AlertsPanel
- RoutePerformance

Live Operations Components

- FleetMonitor
- ActivityFeed
- IncidentTable
- SelectedBusCard
- ControllerSummary

Fleet Components

- FleetTable
- FleetDetailsPanel
- BusStatusCard
- JourneyTimeline
- MiniMap

Routes Components

- RouteTable
- SelectedRoutePanel
- RouteAnalytics
- RecommendationPanel
- SystemLog

Authentication Components

- LoginCard
- OTPCard
- AuthFooter

---

# 11. Data Management

The project does not connect to APIs.

All data should exist inside

src/data

Examples

dashboard.js

fleet.js

routes.js

alerts.js

recommendations.js

activityFeed.js

No mock data should be declared directly inside components.

Always import data.

Example

import fleet from "../../data/fleet";

---

# 12. State Management

Use simple state management.

Preferred

React Context

or

Zustand

Do not use Redux.

Component state should use useState.

Shared UI state should use Context.

---

# 13. Styling Rules

Use Tailwind CSS only.

Avoid

- Inline styles
- CSS Modules
- Styled Components

Use Tailwind utility classes consistently.

Common styling should be extracted into reusable components.

---

---

# 14. Design System

The Dashboard is the single source of truth for the entire application.

Every page must reuse the same visual language.

The following elements must never be redesigned independently.

## Colors

Primary

Background

Surface

Border

Success

Warning

Critical

Information

## Typography

Display

Heading

Section

Body

Caption

## Components

Sidebar

Navbar

Button

Card

Table

Status Chip

Input

Dropdown

Search

Pagination

Badge

Modal

Tooltip

Avatar
---

# Component Ownership

App

└── Router

    ├── AuthLayout

    │      ├── Login

    │      └── OTP

    │

    └── DashboardLayout

            ├── Sidebar

            ├── Navbar

            └── Page

                    ├── Dashboard

                    ├── Live Operations

                    ├── Fleet

                    └── Routes

Every page should only compose components.

Pages should never contain duplicated UI.

Sidebar and Navbar belong exclusively to DashboardLayout.

No page may recreate them.

---

# Component Rules

Every component should have one responsibility.

Examples

Button

Responsible for rendering buttons only.

Table

Responsible for rendering tables only.

StatusChip

Responsible for rendering operational status.

RecommendationCard

Responsible for displaying AI recommendations.

FleetTable

Responsible for displaying fleet data.

Components should never fetch data directly.

Components should receive all information through props.

Presentation components should never contain business logic.

---

# Future Scalability

The project architecture must support future expansion.

Potential future modules include

Analytics

Reports

Passenger Portal

Driver Portal

Notifications

Settings

Administration

The existing architecture should allow these pages to be added without restructuring the project.

---

# Code Quality Standards

Every component must satisfy the following.

Single Responsibility Principle

Reusable

Readable

Maintainable

Accessible

Responsive

Reusable components should be preferred over duplicated JSX.

Magic numbers should be avoided.

Hardcoded values should be isolated inside constants or mock data.

Component names should clearly describe their purpose.

Prefer composition over duplication.

## Spacing

Use an 8px spacing system.

Examples

8

16

24

32

40

48

64

Do not introduce arbitrary spacing values.

## Border Radius

Small

Medium

Large

Maintain consistency across all components.

## Shadows

Use one consistent elevation system.

Avoid multiple shadow styles.

## Icons

Use Lucide React only.

No mixed icon libraries.

## Visual Consistency

Every page must appear as though it belongs to the same enterprise application.

Do not create page-specific button styles, table styles, typography, or cards.

# 15. Typography

Font

Inter

Hierarchy

Display

40px

Heading

32px

Section

20px

Body

16px

Caption

14px

Maintain the same typography across every page.

---

# 16. Color Palette

Primary

#111111

Background

#FFFFFF

Surface

#F8F9FA

Border

#E5E7EB

Success

#22C55E

Warning

#F59E0B

Critical

#EF4444

Information

#3B82F6

No gradients.

No glassmorphism.

No neon effects.

---

# 17. Icons

Use Lucide React only.

Never mix icon libraries.

Icons should maintain consistent sizing.

16px

20px

24px

32px

---

# 18. Responsiveness

Primary Target

Desktop

Supported Widths

1920

1600

1440

1366

1280

Tablet support is optional.

Mobile support is not required for this phase.

---

# 19. Accessibility

All buttons require hover and focus states.

Interactive elements require keyboard navigation.

Maintain sufficient color contrast.

Forms require labels.

Clickable areas should be at least 40px.

---

# 20. Naming Convention

Components

PascalCase

Example

FleetTable.jsx

RecommendationCard.jsx

OperationsMap.jsx

Variables

camelCase

Constants

UPPER_CASE

Folders

PascalCase

---

# 21. Code Organization Rules

Each page should remain under approximately 250 lines.

Each component should remain under approximately 100 lines.

Split large components.

Avoid duplicated JSX.

Extract repeated layouts.

---

# 22. Animation Philosophy

Animations should communicate state.

Allowed

Hover

Selection

Dropdown

Sidebar

Status Changes

Not Allowed

Decorative animations

Long transitions

Background animations

Heavy motion

---

# 23. Mock Functionality

Adhere to real interactions.

Approve

Reject

Focus on Map

Message

Export

Filter

These should trigger placeholder UI interactions only.

Do not implement backend behavior.

---

# 24. Frontend Quality Standards

The generated frontend should resemble production software.

Characteristics

- Modular
- Readable
- Maintainable
- Reusable
- Scalable
- Consistent

Avoid

Hardcoded layouts

Repeated components

Large JSX files

Inline styling

Duplicated logic

---

# 25. Final Development Rules

The Dashboard is the foundation of the design system.

Every other page must reuse its components whenever possible.

The goal is to build one coherent application rather than multiple independent screens.

The frontend architecture should support future backend integration without requiring structural changes.

No feature should compromise maintainability for speed.

This frontend should be treated as production-quality code, even though it currently operates using mock data only.
