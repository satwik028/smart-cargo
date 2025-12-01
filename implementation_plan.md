# Implementation Plan - Shipping Logistics Platform

We will migrate the current static HTML project to a professional, structured Node.js application using **React** and **Vite**. This allows for better code organization, reusable components, and a premium single-page application (SPA) experience.

## Goal
Build a premium shipping logistics web application with a Landing Page, Authentication Flow (Login/Signup/Verify), and the existing Web-to-Lead Shipping Request form.

## User Review Required
> [!IMPORTANT]
> **Tech Stack Decision**: We will use **React** (via Vite) for the frontend structure. This is the industry standard for "structured" web apps. We will use **Vanilla CSS** with modern variables for styling to maintain full control over the "Flexis-inspired" design without external library dependencies.

## Proposed Changes

### 1. Project Scaffolding
- Initialize a new Vite project (`npm create vite@latest`).
- Install `react-router-dom` for navigation.
- Install `remixicon` for consistent iconography.

### 2. Directory Structure
```text
src/
├── assets/          # Images, videos, fonts
├── components/      # Reusable UI parts
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Button.jsx
│   └── Input.jsx
├── pages/           # Main views
│   ├── Landing.jsx  # Flexis-inspired home page
│   ├── Login.jsx    # User login
│   ├── Signup.jsx   # User registration
│   ├── Verify.jsx   # Email confirmation UI
│   └── Request.jsx  # The Web-to-Lead form
├── styles/          # CSS modules and global styles
│   ├── main.css
│   └── variables.css
└── App.jsx          # Routing configuration
```

### 3. Feature Implementation

#### [NEW] Landing Page (`Landing.jsx`)
- **Design**: Inspired by *Flexis Mobility*. Large hero section, clean typography, "bento grid" style feature highlights.
- **Content**: Inspired by *Maersk*. Sections for "Integrated Logistics", "Sustainability", and "Global Network".

#### [NEW] Authentication (`Login.jsx`, `Signup.jsx`, `Verify.jsx`)
- **UI**: Clean, centered cards with premium input styling.
- **Flow**: Signup -> "Check your email" (Verify) -> Login.
- **Note**: This will be a frontend simulation of the auth flow for the prototype.

#### [MIGRATE] Shipping Request (`Request.jsx`)
- Port the existing `web-to-lead.html` code into a React component.
- Preserve the "Hidden Iframe" logic for Salesforce submission.
- Maintain the premium styling we just built.

## Verification Plan
### Automated Tests
- Build the project using `npm run build` to ensure no errors.
- Linting checks.

### Manual Verification
- **Landing Page**: Verify responsiveness and aesthetic alignment with reference.
- **Navigation**: Click through all links (Home -> Signup -> Verify -> Login -> Request).
- **Form Submission**: Test the Web-to-Lead form again to ensure the React port works correctly with Salesforce.
