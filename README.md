# Anjos dos Gatos - Frontend

This repository contains the frontend codebase for the "Anjos dos Gatos" project, a modern web application designed to manage pet adoption processes efficiently. The application allows users to manage pet information, handle adoption forms, and streamline the adoption process.

## Table of Contents

- [Project Description](#project-description)
- [Directory Structure](#directory-structure)
- [Technologies Used](#technologies-used)
- [Getting Started](#getting-started)
- [Scripts](#scripts)
- [License](#license)

---

## Project Description

The "Anjos dos Gatos" frontend is a React-based web application that provides a user-friendly interface for managing pets and adoption forms. It includes features such as:

- Viewing and managing pet information.
- Handling adoption requests and forms.
- Authentication and protected routes for secure access.
- Responsive design for optimal user experience across devices.

---

## Directory Structure

The project is organized as follows:

```
.
├── public/                 # Static assets
├── src/                    # Source code
│   ├── adoption_form/      # Adoption form components and services
│   ├── api/                # API configuration
│   ├── auth/               # Authentication context and utilities
│   ├── components/         # Shared components (e.g., Sidebar)
│   ├── error/              # Error handling components
│   ├── forms/              # Adoption form response handling
│   ├── layout/             # Layout components for public and protected routes
│   ├── login/              # Login page
│   ├── pets/               # Pet management components and services
│   ├── photo/              # Photo management components and services
│   ├── styles/             # Global styles
│   └── App.tsx             # Main application component
├── .gitignore              # Git ignore file
├── index.html              # HTML entry point
├── package.json            # Project metadata and dependencies
├── tsconfig.json           # TypeScript configuration
├── vite.config.ts          # Vite configuration
└── README.md               # Project documentation
```

---

## Technologies Used

The project leverages the following technologies:

### Frontend

- **React**: A JavaScript library for building user interfaces.
- **React Router**: For routing and navigation.
- **TypeScript**: For static typing and improved developer experience.
- **Axios**: For HTTP requests.
- **CSS Modules**: For scoped and modular styling.
- **Vite**: A fast build tool for modern web projects.

### Development Tools

- **ESLint**: For linting and code quality.
- **Prettier**: For code formatting.
- **Node.js**: For managing dependencies and running scripts.

---

## Getting Started

### Prerequisites

Ensure you have the following installed:

- **Node.js** (v16 or higher)
- **npm** (v8 or higher)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/LuisFelipeMarrote/fin-frontend.git
   cd fin-frontend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

---

## Scripts

The following scripts are available in the `package.json`:

- **`npm run dev`**: Starts the development server.
- **`npm run build`**: Builds the project for production.
- **`npm run lint`**: Runs ESLint to check for code quality issues.
- **`npm run preview`**: Previews the production build.

---

## License

This project is licensed under the [MIT License](LICENSE).

---
