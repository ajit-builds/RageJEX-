# RageJEX Transit
# Frontend Development Guide (FDG)

Version: 1.0

Status: Approved

Scope: Admin Portal Frontend

---

# 1. Purpose

The Frontend Development Guide establishes coding standards, architectural principles, development workflows, naming conventions, and quality guidelines for the RageJEX Transit frontend.

Every contributor, whether human or AI, must follow these standards.

The objective is to produce a frontend that is:

- Clean
- Modular
- Maintainable
- Scalable
- Production-ready

---

# 2. Development Philosophy

The frontend should be built as a scalable React application.

The primary focus is not speed.

The primary focus is maintainability.

Every architectural decision should favor readability and long-term scalability over short-term convenience.

---

# 3. Core Principles

The project follows these principles.

- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- Separation of Concerns
- Composition over Inheritance
- Reusability over Duplication
- Simplicity over Cleverness
- Consistency over Creativity

---

# 4. Project Scope

Current implementation includes only:

Authentication

- Login
- OTP

Operations Portal

- Dashboard
- Live Operations
- Fleet
- Routes

No additional pages should be created.

Future pages should not affect the existing architecture.

---

# 5. React Guidelines

Use Functional Components only.

Never use Class Components.

Prefer hooks over lifecycle patterns.

Use:

- useState
- useEffect
- useMemo
- useCallback (only when necessary)
- useContext

Avoid unnecessary hooks.

---

# 6. Component Guidelines

Every component should have one responsibility.

Components should be:

Small
Focused
Reusable
Predictable

Presentation components should never perform business logic.

Business logic should remain in parent containers.

---

# 7. Folder Guidelines

Every component should exist inside its own folder.

Example

/components/common/Button/

Button.jsx

index.js

Avoid placing multiple unrelated components in a single file.

---

# 8. File Size Guidelines

Recommended limits

Component: < 100 lines
Page: < 250 lines
Utility: < 150 lines

If exceeded, split into smaller modules.

---

# 9. Naming Convention

Components: PascalCase (e.g., FleetTable.jsx)
Variables: camelCase
Constants: UPPER_CASE
Folders: PascalCase
Functions: camelCase
Hooks: useSomething()

---

# 10. Import Order

Always maintain this order.

React
Third-party libraries
Layouts
Components
Hooks
Utilities
Constants
Styles
Relative imports

---

# 11. Data Management

Mock data resides only in: `src/data`

Never hardcode arrays inside components.

Correct: `import fleet from "../../data/fleet";`
Incorrect: `const fleet = [...]` inside JSX.

---

# 12. Routing

React Router manages navigation.

App.jsx should only initialize routing.

Pages should never define routing logic.

---

# 13. State Management

Local State: useState
Shared UI State: Context API
Future Global State: Zustand

Redux is unnecessary.

---

# 14. Styling Guidelines

Tailwind CSS only.

Avoid: Inline styles, CSS Modules, Styled Components, SCSS.

Maintain utility class consistency.

---

# 15. Tailwind Rules

Prefer reusable utility combinations.

Avoid extremely long class strings.

Extract repeated UI into components instead of repeating utility classes.

Maintain spacing consistency.

Use an 8px spacing system.

---

# 16. Design Consistency

Every page must follow the Dashboard design system.

Do not create page-specific styles.

Reuse: Buttons, Cards, Typography, Status Chips, Navigation, Tables, Colors, Spacing.

---

# 17. Accessibility

Every interactive element must support:

Keyboard navigation
Hover state
Focus state
Proper labels
Visible focus ring
Clickable area ≥ 40px

Maintain WCAG-compliant contrast ratios.

---

# 18. Responsive Guidelines

Primary Target: Desktop

Supported widths: 1920, 1600, 1440, 1366, 1280.

Tablet support is optional.

Mobile is not required.

---

# 19. Icons

Only Lucide React.

Do not mix icon libraries.

Maintain consistent sizing: 16px, 20px, 24px, 32px.

---

# 20. Charts

Use Recharts.

Charts should communicate operational information.

Avoid decorative charts.

---

# 21. Maps

Use a placeholder Leaflet container.

No backend map integration.

No live GPS.

Map component should be easily replaceable.

---

# 22. Animations

Animations must communicate interaction.

Allowed: Hover, Dropdown, Sidebar, Selection, Loading, Disabled.
Not Allowed: Background animations, Large transitions, Decorative effects, Parallax.

---

# 23. Error Handling

Every interactive component should support:

Loading, Empty, Error, Success (even when using mock data).

---

# 24. Performance Guidelines

Avoid unnecessary re-renders.

Memoize expensive calculations.

Lazy load routes where appropriate.

Avoid deeply nested JSX.

Keep component trees shallow.

---

# 25. Git Guidelines

Use feature-based commits.
Examples: `feat: dashboard layout`, `feat: fleet table`, `fix: sidebar responsiveness`.

Avoid vague commit messages.

---

# 26. Code Review Checklist

Before merging any component verify:

Component is reusable
No duplicated JSX
No inline styles
Naming follows convention
Accessibility verified
Responsive verified
Imports organized
No unused code

---

# 27. AI Development Guidelines

AI should:

Understand architecture before coding.
Never generate duplicate components.
Reuse existing components whenever possible.
Prefer composition over rewriting.
Never redesign approved UI.
Never change spacing or typography without instruction.
Never introduce new colors.
Never change navigation structure.
Never modify component names without approval.

---

# 28. AI Refactoring Rules

When improving generated code:

Extract duplicate components.
Simplify JSX.
Improve readability.
Preserve behavior.
Do not modify UI appearance.
Do not change user interactions.

---

# 29. Future Scalability

The architecture must support future modules (Analytics, Reports, Passenger Portal, Driver Portal, Settings).

No architectural restructuring should be required.

---

# 30. Quality Standards

Every piece of code should satisfy: Readable, Reusable, Maintainable, Predictable, Accessible, Responsive, Production-quality.

Avoid shortcuts, hacks, or temporary fixes.

---

# 31. AI Execution Rules

Before generating any code, the AI must:

1. Understand the FAS.
2. Understand the UCS.
3. Follow the Dashboard Design System.
4. Build reusable components before pages.
5. Reuse components wherever possible.
6. Keep App.jsx minimal.
7. Use mock data only.
8. Never sacrifice architecture for speed.
9. Prioritize consistency over optimization.
10. Produce production-quality frontend code.

---

# 32. Source of Truth

The frontend has four authoritative sources: FAS, UCS, Figma Design, Mock Data.

If conflicts arise:

Architecture takes precedence over implementation.
Design takes precedence over interpretation.
Mock data takes precedence over hardcoded values.

---

# 33. Final Development Rule

The objective is to engineer a maintainable frontend that accurately represents the approved design while following enterprise software engineering standards, supporting future backend integration without architectural changes.
