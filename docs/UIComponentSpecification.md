# RageJEX Transit
# UI Component Specification (UCS)

Version: 1.0

Status: Approved

Scope: Admin Portal Frontend

---

# 1. Purpose

The UI Component Specification defines every reusable frontend component used throughout the RageJEX Transit Admin Portal.

This document establishes:

- Component responsibilities
- Component hierarchy
- Component variants
- Props
- Behaviour
- Reusability rules
- Styling consistency

This document acts as the single source of truth for the UI component library.

No component should be created unless it is defined here or follows the standards established in this specification.

---

# 2. Component Design Philosophy

Every component must satisfy the following principles.

- Single Responsibility Principle
- Reusable
- Stateless whenever possible
- Easily composable
- Accessible
- Responsive
- Maintainable

Components should never contain business logic.

Components should receive data through props.

Components should never contain mock data directly.

---

# 3. Component Categories

The project contains six categories of components.

Common Components

Authentication Components

Dashboard Components

Live Operations Components

Fleet Components

Routes Components

---

# 4. Common Components

These components are shared across the entire application.

---

## Sidebar

Purpose

Primary application navigation.

Used In

Dashboard

Fleet

Routes

Live Operations

Contains

Logo

Navigation Items

Support Button

Logout Button

Behaviour

Highlights current route.

Supports collapsed state (future).

Props

- navigationItems
- activeRoute

---

## TopNavbar

Purpose

Global application header.

Contains

Application title

Search Bar

Notification Icon

Signal Status

Clock

User Avatar

Behaviour

Always fixed.

Shared across every page.

Props

- pageTitle
- user
- systemStatus

---

## SearchBar

Purpose

Universal search component.

Placeholder

Search buses, routes, drivers...

Props

- placeholder
- value
- onChange

Variants

Default

Compact

---

## Button

Purpose

Primary interaction component.

Variants

Primary
Secondary
Outline
Danger
Ghost

Sizes

Small
Medium
Large

States

Default
Hover
Active
Disabled
Loading

---

## Card

Purpose

Reusable container.

Used for

KPI
Alerts
Recommendations
Statistics
Analytics

Variants

Default
Elevated
Bordered

---

## StatusChip

Purpose

Display operational status.

Variants

Healthy
Delayed
Critical
Warning
Offline
Prediction Active
Driver Contacted

---

## Badge

Purpose

Small labels.

Examples

NEW
LIVE
HIGH PRIORITY
ACTIVE ALERT
Queued

---

## Avatar

Purpose

Display logged-in user.

Variants

Image
Initials

---

## Table

Purpose

Reusable data table.

Supports

Sorting
Pagination
Selection
Row Hover

---

## Pagination

Purpose

Navigate tables.

Supports

Previous
Next
Page Numbers

---

## Modal

Purpose

Confirmation dialogs.

Future use.

---

## Tooltip

Purpose

Display contextual help.

Future use.

---

## Dropdown

Purpose

Reusable dropdown selector.

Used for

Route Filter
Depot Filter
Status Filter

---

# 5. Authentication Components

---

## LoginCard

Purpose

Primary login interface.

Contains

Logo
Email
Password
Remember Me
Continue as Passenger
Sign In
Forgot Password
Support

---

## OTPCard

Purpose

OTP verification.

Contains

OTP Input
Submit Button
Support Link

---

## AuthFooter

Purpose

Footer shown on authentication pages.

Contains

Legal
Privacy
Support
System Status

---

# 6. Dashboard Components

---

## KPIRow

Purpose

Displays six KPI cards.

Children

KPICard

---

## KPICard

Purpose

Display operational metrics.

Examples

Active Fleet
Healthy Headways
Average Delay
Network Stability

Structure

Title
Value
Mini Chart
Status Label

---

## OperationsMap

Purpose

Primary operational map.

Contains

Map
Vehicles
Risk Zones
Holding Points
Controls (Zoom, Layers, Center, Legend)

---

## RecommendationPanel

Purpose

AI recommendations.

Contains

Conflict ID
Recommendation
Confidence
Approve
Reject

---

## AlertPanel

Purpose

Operational alerts.

Priority

Critical
High
Medium
Low

---

## RoutePerformanceTable

Purpose

Displays poor performing routes.

Columns

Route
Average Delay
Status

---

# 7. Live Operations Components

---

## FleetMonitor

Purpose

Display buses currently active.

Contains

Bus Number
Status
Delay

---

## SelectedBusCard

Purpose

Focused vehicle information.

Contains

Vehicle
Driver
ETA
Current Stop
Delay
Contact Driver

---

## ActivityFeed

Purpose

Operational activity timeline.

Displays

Incidents
Driver Messages
AI Events
Traffic Updates

---

## IncidentTable

Purpose

Active incidents.

Columns

Incident ID
Category
Severity
Location
Action

---

## ControllerSummary

Purpose

Controller performance.

Displays

Shift Efficiency
AI Suggestions
Team Status

---

# 8. Fleet Components

---

## FleetTable

Purpose

Fleet management table.

Columns

Bus
Route
Driver
Current Stop
Speed
Delay
Status

Supports

Sorting
Pagination
Selection

---

## FleetDetailsPanel

Purpose

Detailed bus information.

Contains

Driver
Current Speed
Occupancy
Next Stop
Mini Map
Journey Timeline
Actions (Focus on Map, Message, Live View)

---

## JourneyTimeline

Purpose

Display journey events.

Examples

Shift Started
Entered Route
Traffic Delay
Recovery

---

## MiniMap

Purpose

Small live location preview.

---

# 9. Routes Components

---

## RouteTable

Purpose

Display monitored routes.

Columns

Route
Fleet Count
Average Headway
Average Delay
Risk
Status

---

## SelectedRoutePanel

Purpose

Detailed route analytics.

Contains

Distance
Occupancy
Scheduled Headway
Current Headway
Performance
Recommendation

---

## PerformanceChart

Purpose

Visual route performance.

Displays

Headway Stability
Delay Trends

---

## RecommendationCard

Purpose

Operational recommendation.

Actions

Approve
Reject

---

## SystemLog

Purpose

Timeline of route operations.

Displays

Holding Applied
Traffic Increase
Prediction Generated
Recovered

---

# 10. Component Hierarchy

App
DashboardLayout
Sidebar
TopNavbar
Page
Dashboard (KPIRow, OperationsMap, RecommendationPanel, AlertPanel, RoutePerformanceTable)
Fleet (FleetTable, FleetDetailsPanel (JourneyTimeline, MiniMap))
Routes (RouteTable, SelectedRoutePanel (PerformanceChart, SystemLog))
Live Operations (FleetMonitor, ActivityFeed, IncidentTable, ControllerSummary)
Authentication (LoginCard, OTPCard, AuthFooter)

---

# 11. Component Communication

Parent components own state.

Child components receive data through props.

Children should never mutate parent state.

Data Flow

Top ➔ Parent ➔ Child ➔ UI

No component should directly import another page.

---

# 12. Reusability Rules

Before creating a new component, verify whether an existing component can be reused.

Never duplicate:

Buttons
Tables
Cards
Badges
Status Chips
Search Bars
Dropdowns
Navigation

---

# 13. Component Naming Convention

Components use PascalCase.

Examples: FleetTable, OperationsMap, StatusChip, RecommendationPanel, KPICard.

Files: One component per folder.
Example: `/components/common/Button/Button.jsx`, `/components/common/Button/index.js`.

---

# 14. Styling Rules

Every component must follow the global design system.

No component may introduce:

New typography
New shadows
New border radius
New colors
New spacing

Every reusable component should inherit styles from the design system.

---

# 15. Future Components

Reserved components.

Analytics Dashboard
Reports
Notification Center
Driver Portal Components
Passenger Portal Components
Settings Components

These should follow the same architecture and naming conventions defined in this specification.

---

# 16. Final Rules

The component library is the foundation of the frontend.

Pages assemble components.

Components build the interface.

Layouts assemble pages.

The application must always grow by extending this component library rather than creating isolated page-specific implementations.

Consistency and reusability take precedence over speed of development.
