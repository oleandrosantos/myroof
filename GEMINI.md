# MyRoof Project Instructions

## Project Overview
MyRoof is a comprehensive personal platform designed to manage the entire lifecycle of a property, from purchasing off-plan to moving in and daily home management. It acts as an "ERP for your home," centralizing the financial, operational, and documentary aspects of homeownership.

Currently, this directory serves as the starting point for the project and contains the core product specification (`myroof.md`).

## Planned Tech Stack
When implementation begins, adhere to the following stack defined in the specification:
*   **Frontend Framework:** Nuxt 4 (Vue 3)
*   **Language:** TypeScript
*   **State Management:** Pinia
*   **Styling:** TailwindCSS
*   **UI Components:** Shadcn Vue
*   **Database:** PostgreSQL
*   **Infrastructure/Deployment:** Docker, Coolify

## Architectural & Development Guidelines
*   **Modular Design:** The system is planned to be modular, covering areas such as:
    *   Dashboard & Analytics
    *   Property Details & Construction Tracking
    *   Financial (Installments, Financing, FGTS, Subsidies)
    *   Home Costs & Condominium Management
    *   Document Organization
    *   Furniture Planning & Moving Checklists
    *   Asset Inventory & Maintenance
*   **Language:** The project specification and domain are written in Portuguese. Code implementations (variables, models) should ideally stick to English conventions for standard development, but user-facing features, content, and specific domain terminologies may require Portuguese.
*   **Reference Document:** Always consult `myroof.md` for detailed feature requirements, MVP definitions, and the specific data points needed for each module before starting development.

<!-- SPECKIT START -->
For additional context about technologies to be used, project structure,
shell commands, and other important information, read the current plan at:
specs/001-mvp-dashboard/plan.md
<!-- SPECKIT END -->
