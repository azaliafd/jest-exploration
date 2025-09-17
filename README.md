# Jest Exploration

A simple React project for exploring Jest, TypeScript, Tailwind CSS, Prettier, ESLint, and Zustand. This project focuses on setting up a robust testing environment with Jest for "in-component" and "in-store" testing.

## Table of Contents

- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Scripts](#scripts)
- [Testing](#testing)
- [State Management](#state-management)
- [Styling](#styling)
- [Code Quality](#code-quality)
- [What is "Testing Inside"?](#what-is-testing-inside)
- [Contributing](#contributing)
- [License](#license)

## Features

-   **React 18+** with TypeScript for a modern development experience.
-   **Vite** for blazing fast development server and optimized builds.
-   **Jest** as the primary testing framework, ensuring robust unit and component testing.
-   **React Testing Library** for user-centric component testing.
-   **Zustand** for lightweight and powerful state management.
-   **Tailwind CSS v3.x** for utility-first styling.
-   **Prettier** for consistent code formatting.
-   **ESLint** for identifying and reporting on problematic patterns in JavaScript/TypeScript code.

## Prerequisites

Before you begin, ensure you have the following installed:

-   Node.js (LTS version recommended)
-   pnpm (or npm/yarn, but pnpm is used in this guide)

## Installation

To get this project up and running on your local machine, follow these steps:

1.  **Clone the repository (or create a new project as guided):**
    ```bash
    git clone <repository-url>
    cd jest-exploration-strict
    # If you started from scratch, you'd be in your project directory already.
    ```

2.  **Install dependencies:**
    ```bash
    pnpm install
    ```

## Project Structure
jest-exploration-strict/
├── public/
├── src/
│ ├── assets/
│ ├── components/ (e.g., reusable UI components)
│ ├── stores/ (Zustand stores)
│ │ └── counterStore.ts
│ │ └── counterStore.test.ts
│ ├── App.tsx
│ ├── App.test.tsx
│ ├── main.tsx
│ ├── index.css
│ └── setupTests.ts
├── .eslintrc.cjs
├── .prettierrc.js
├── babel.config.cjs
├── jest.config.cjs
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
├── tsconfig.node.json
├── vite-env.d.ts
├── vite.config.ts
└── package.json
code
Code
## Scripts

In `package.json`, you'll find the following scripts:

-   `pnpm dev`: Starts the development server with Vite.
-   `pnpm build`: Builds the project for production.
-   `pnpm lint`: Runs ESLint to check for code quality issues.
-   `pnpm format`: Runs Prettier to format your code.
-   `pnpm test`: Runs all Jest tests.
-   `pnpm test:watch`: Runs Jest in watch mode, rerunning tests on file changes.
-   `pnpm test:coverage`: Runs Jest tests and generates a code coverage report.

## Testing

This project uses **Jest** with **React Testing Library** for testing.

-   **Unit Tests for Zustand Store:** See `src/stores/counterStore.test.ts` for an example of testing the state management logic in isolation.
-   **Component Tests for React Components:** See `src/App.test.tsx` for an example of testing a React component using `jsdom` environment, simulating user interactions.

To run tests:

```bash
pnpm test
pnpm test:watch # for interactive watch mode
pnpm test:coverage # to see coverage report
```

Ini adalah representasi visual dari output terminal setelah menjalankan pnpm test:coverage dengan Jest, menunjukkan cakupan kode. Gambar ini akan muncul dalam bagian "Testing" di README.md untuk mengilustrasikan hasil tes.


### State Management
Zustand is used for simple and scalable state management. The src/stores/counterStore.ts file demonstrates how to define a store and its actions.

### Styling
Tailwind CSS v3.x is configured for utility-first styling. You can find the main CSS directives in src/index.css and the configuration in tailwind.config.js.

### Code Quality
Prettier ensures consistent code style across the project. Run pnpm format to auto-format your code.

ESLint catches potential bugs and enforces coding standards. Run pnpm lint to check for issues.

#### What is "Testing Inside"?
"Testing Inside" refers to writing unit and component tests that are run in a controlled environment (like Node.js with jsdom for React components) without needing a full browser. This contrasts with "End-to-End (E2E) Testing" which runs the entire application in a real browser.
In this project, you'll find examples of:
- Unit Testing: Isolating and testing functions or logic (e.g., Zustand store actions).
- Component Testing: Rendering React components in a simulated DOM environment and interacting with them as a user would, verifying their behavior and rendered output.

This approach allows for fast feedback, easy debugging, and robust verification of individual parts of your application.

### Contributing
Feel free to explore, modify, and extend this project. If you find any issues or have suggestions, please open an issue or pull request.