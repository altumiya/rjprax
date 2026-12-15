// 1. MONOREPO ARCHITECTURE

// WHAT?
// Monorepo = Multiple projects stored in ONE Git repository.

// WHY?
// - Share code between projects.
// - Manage dependencies centrally.
// - Maintain consistent coding standards.
// - Easier code sharing and collaboration.

// EXAMPLE:
// One repository containing frontend, admin and backend.

// my-project/
// |
// |-- apps/
// |   |-- website/       // Customer React application
// |   |-- admin/         // Admin React application
// |   |-- server/        // Node.js backend
// |
// |-- packages/
// |   |-- ui/            // Shared UI components
// |   |-- utils/         // Shared utility functions
// |   |-- config/        // Shared configurations
// |
// |-- package.json
// |-- package-lock.json

// HOW IT WORKS?
// Website, admin and server are separate applications. They can reuse code from shared packages.

// ADVANTAGES:
// - Code reuse.
// - Centralized dependency management.
// - Easier maintenance.
// - Consistent configurations.

// DISADVANTAGES:
// - Repository can become large.
// - More complex tooling and setup.
// - Changes can affect multiple applications.

// TOOLS:
// Turborepo, Nx, pnpm workspaces.

// WHEN TO USE?
// When multiple related applications need to share code.

// 2. POLYREPO ARCHITECTURE
// WHAT?
// Polyrepo = Every project has its OWN Git repository.

// EXAMPLE:

// website/       -> Separate Git repository
// admin/         -> Separate Git repository
// server/        -> Separate Git repository
// shared-ui/     -> Separate Git repository

// HOW IT WORKS?
// Each application is developed, deployed and maintained independently.

// ADVANTAGES:
// - Independent development.
// - Separate deployment pipelines.
// - Better isolation between projects.
// - Smaller individual repositories.

// DISADVANTAGES:
// - Sharing code is harder.
// - Dependencies may become inconsistent.
// - Changes across projects require coordination.

// WHEN TO USE?
// When projects are independent and have separate teams, deployment cycles or ownership.

// MONOREPO VS POLYREPO:
// Monorepo = Multiple projects, one repository.
// Polyrepo = Multiple projects, separate repositories.

// IMPORTANT:
// Neither is universally better.
// Choose according to project size, team and requirements.

// 3. BARREL FILE
// WHAT?
// A barrel file is usually an index.js file that exports multiple files from one central location.

// WITHOUT BARREL FILE:

// import Header from "./components/Header";
// import Footer from "./components/Footer";
// import Button from "./components/Button";

// WITH BARREL FILE:

// components/index.js

// export { default as Header } from "./Header";
// export { default as Footer } from "./Footer";
// export { default as Button } from "./Button";

// NOW IMPORT:

// import { Header, Footer, Button } from "./components";

// WHY USE IT?
// - Cleaner imports.
// - Centralized exports.
// - Easier code organization.
// - Hides internal folder structure.

// IMPORTANT:
// Barrel files are optional, not compulsory.

// CAUTION:
// Large barrel files can cause circular dependencies and unnecessary module loading in some setups.
// Use them thoughtfully, especially in large applications.

// 4. ENVIRONMENT VARIABLES

// WHAT?
// Environment variables store configuration values outside the application source code.

// WHY?
// Different environments need different configurations.

// EXAMPLE:

// Development:
// API_URL = http://localhost:4000

// Production:
// API_URL = https://api.example.com

// .env.development
// VITE_API_URL=http://localhost:4000

// .env.production
// VITE_API_URL=https://api.example.com

// ACCESS IN VITE REACT:

// const API_URL = import.meta.env.VITE_API_URL;

// WHY VITE_API_URL?
// Vite exposes frontend environment variables only when they have the VITE_ prefix by default.

// ENVIRONMENT TYPES:

// Development = Local development.
// Production  = Live application.
// Testing     = Automated testing environment.

// IMPORTANT SECURITY RULES:

// - Never store passwords or private API secrets in frontend .env.
// - VITE_ variables are exposed to browser users.
// - Keep secret keys in backend environment variables.
// - Add .env files containing secrets to .gitignore.
// - Provide .env.example with variable names but no secrets.

// 5. ENVIRONMENT-BASED CONFIGURATION
// WHAT?
// Keeping different configurations for different environments.

// EXAMPLE:

// config.js

// const config = {
//     development: {
//         apiUrl: "http://localhost:4000"
//     },

//     production: {
//         apiUrl: "https://api.example.com"
//     }
// };

// export default config[import.meta.env.MODE];

// WHY?
// - Avoid manually changing API URLs.
// - Different settings for development and production.
// - Easier deployment and maintenance.

// IMPORTANT:
// Vite automatically loads environment-specific .env files.
// Prefer its built-in environment handling for simple cases.

// 6. LOCAL STATE
// WHAT?
// State used inside ONE component.

// EXAMPLE:

// import { useState } from "react";

// function Counter() {
//     const [count, setCount] = useState(0);

//     return (
//         <button onClick={() => setCount(count + 1)}>
//             {count}
//         </button>
//     );
// }

// WHEN TO USE?
// - Input fields.
// - Dropdowns.
// - Modal open/close.
// - Password visibility.
// - Local counters.
// - Tabs.

// WHY?
// Other components don't need this data.

// TOOL:
// useState or useReducer.

// 7. GLOBAL STATE
// WHAT?
// State shared between multiple components across the application.

// EXAMPLE:
// User login information.

// Navbar needs user information.
// Profile page needs user information.
// Dashboard needs user information.

// Instead of maintaining separate copies,
// store shared state centrally.

// WHEN TO USE?
// - Logged-in user information.
// - Authentication status.
// - Shopping cart.
// - Wishlist.
// - Shared application preferences.
// - Data needed by distant components.

// TOOLS:
// Context API, Redux Toolkit, Zustand.

// IMPORTANT:
// Don't make every state global.
// Keep state local when only one component needs it.

// 8. LIFTING STATE UP

// WHAT?
// Moving state from a child component to its common parent.

// WHY?
// When multiple child components need the same state.

// EXAMPLE:

// Parent
//   |
//   |-- Child A (changes data)
//   |
//   |-- Child B (displays data)

// Move state into Parent. Pass data and update functions through props.

// IMPORTANT:
// Lifting state up is useful for sharing state between nearby components without introducing global state.

// 9. CONTEXT API
// WHAT?
// React Context allows components to share data without
// manually passing props through every intermediate component.

// PROBLEM: PROP DRILLING

// App
//  |
//  |-- Navbar
//  |     |
//  |     |-- UserProfile
//  |
//  |-- Dashboard

// Passing user data through components that don't need it creates unnecessary prop drilling.

// SOLUTION: CONTEXT API

// import { createContext, useContext, useState } from "react";

// const UserContext = createContext();

// function App() {
//     const [user, setUser] = useState("Altaf");

//     return (
//         <UserContext.Provider value={{ user, setUser }}>
//             <Navbar />
//         </UserContext.Provider>
//     );
// }

// function Navbar() {
//     return <UserProfile />;
// }

// function UserProfile() {
//     const { user } = useContext(UserContext);

//     return <h1>{user}</h1>;
// }

// HOW IT WORKS?

// 1. createContext() creates a context.
// 2. Provider makes data available to its descendants.
// 3. useContext() reads that data.
// 4. Updating context state updates consuming components.

// WHEN TO USE?
// - Theme (dark/light).
// - Language preferences.
// - Simple authentication information.
// - Shared application settings.

// ADVANTAGES:
// - Avoids prop drilling.
// - Built into React.
// - Simple setup.

// LIMITATIONS:
// - Context updates can re-render consumers.
// - Not a complete state management solution.
// - Large, frequently changing state can become difficult to organize.

// IMPORTANT:
// Context shares state; it does not automatically manage complex state logic.

// 10. REDUX TOOLKIT (RTK)

// WHAT?
// Redux Toolkit is the recommended way to manage complex shared application state using Redux.

// WHY?
// When multiple components need shared state and updates become complex.

// EXAMPLE:
// Shopping application.

// Navbar needs cart count.
// Cart page needs cart items.
// Checkout needs cart total.
// Product page needs add-to-cart functionality.

// REDUX ARCHITECTURE:

// React Components
//       |
//       | dispatch(action)
//       v
//     Slice
//       |
//       v
//     Reducer
//       |
//       v
//     Redux Store
//       |
//       | useSelector()
//       v
// React Components

// IMPORTANT TERMS:

// Store:
// Central place where Redux state is stored.

// Slice:
// Contains a feature's initial state and reducers.

// Action:
// Describes what happened.

// Reducer:
// Defines how state changes.

// useDispatch():
// Sends actions to Redux.

// useSelector():
// Reads data from Redux store.

// createSlice():
// Creates reducers and action creators.

// createAsyncThunk():
// Handles asynchronous operations like API calls.

// EXTRA REDUX FEATURES:

// Middleware:
// Handles additional logic between dispatch and reducer.

// RTK Query:
// Handles API fetching, caching and synchronization.

// Persist:
// Stores selected Redux state across page refreshes, commonly using redux-persist and localStorage.

// 11. CONTEXT API VS REDUX TOOLKIT

// CONTEXT API:

// - Built into React.
// - Good for simple shared state.
// - Less setup.
// - No separate store required.
// - Can become difficult to organize for complex state.

// REDUX TOOLKIT:

// - External state management library.
// - Better structure for complex shared state.
// - Centralized updates through reducers.
// - Middleware and Redux DevTools.
// - Supports async logic and RTK Query.

// WHEN TO USE WHAT?

// Context API:
// Theme, language, simple authentication information.

// Redux Toolkit:
// Shopping cart, complex user state, multiple shared features and complex application state.

// IMPORTANT:
// Redux is NOT always better than Context. Choose according to application complexity.

// 12. GLOBAL STATE VS SERVER STATE

// GLOBAL CLIENT STATE:
// State created and managed by the frontend.

// Examples:
// - Theme.
// - Sidebar open/close.
// - Selected filters.
// - Shopping cart (if managed locally).
// - UI preferences.

// SERVER STATE:
// Data that comes from the backend/database.

// Examples:
// - Products.
// - Orders.
// - User profile.
// - Reviews.
// - Dashboard data.

// IMPORTANT:
// Server state has additional problems:
// - Loading.
// - Errors.
// - Caching.
// - Refetching.
// - Synchronization.

// TOOLS:
// RTK Query, TanStack Query.

// Don't automatically put all API responses into Redux.
// Use a server-state tool when caching and synchronization are important.

// 13. WHERE SHOULD STATE LIVE?

// ONE COMPONENT NEEDS DATA?
// -> useState / useReducer.

// SIBLING COMPONENTS NEED DATA?
// -> Lift state to their common parent.

// MANY COMPONENTS NEED SIMPLE SHARED DATA?
// -> Context API.

// COMPLEX SHARED CLIENT STATE?
// -> Redux Toolkit / Zustand.

// API DATA NEEDS CACHING AND SYNCHRONIZATION?
// -> RTK Query / TanStack Query.

// IMPORTANT:
// State should live as close as possible to the components that actually need it.

// 14. OTHER IMPORTANT SYSTEM DESIGN CONCEPTS

// A. SINGLE SOURCE OF TRUTH
// Keep one authoritative source for each piece of state. Avoid maintaining duplicate copies of the same data.

// B. SEPARATION OF CONCERNS
// Keep UI, API calls, business logic and state management in separate responsibilities.

// C. REUSABILITY
// Create reusable components, hooks and utility functions.

// D. SCALABILITY
// Organize code so new features can be added without making existing code difficult to maintain.

// E. CODE SPLITTING
// Divide large application bundles into smaller chunks.
// React.lazy() + Suspense can load components when needed.

// F. LAZY LOADING
// Load a component or page only when required.

// G. DEPENDENCY MANAGEMENT
// Keep track of installed packages and their versions.

// package.json = Project dependencies and scripts.
// package-lock.json = Exact dependency installation tree.

// H. CIRCULAR DEPENDENCIES
// Avoid files importing each other in a circular manner. It can create unexpected module-loading problems.

// I. REUSABLE CUSTOM HOOKS
// Extract reusable stateful logic into custom hooks.
// Example: useAuth(), useFetch(), useDebounce().

// J. ERROR HANDLING
// Use:
// - Error boundaries for React rendering errors.
// - API error handling for failed requests.
// - Loading states for pending requests.
// - 404 pages for unknown routes.
// - Fallback UI for unexpected errors.

// K. CODE QUALITY
// Use ESLint, Prettier and consistent naming conventions.

// L. TYPESCRIPT
// Use TypeScript when useful for type safety, better maintainability and fewer runtime mistakes.

// FINAL SYSTEM DESIGN SUMMARY

// MONOREPO       = Multiple projects, one repository.
// POLYREPO       = Separate repository for each project.
// BARREL FILE    = Centralized exports using index.js.
// ENV VARIABLES  = Configuration outside source code.
// ENV CONFIG     = Different settings for different environments.

// LOCAL STATE    = State inside a component.
// GLOBAL STATE   = Shared state across components.
// LIFTING STATE  = Move state to a common parent.
// CONTEXT API    = Share state without prop drilling.
// REDUX TOOLKIT  = Structured management of complex shared state.
// SERVER STATE   = Data fetched and synchronized with backend.

// useState       = Simple component state.
// useReducer     = More complex component-level state logic.
// Context API    = Simple shared state.
// Redux Toolkit  = Complex shared client state.
// RTK Query      = API fetching, caching and synchronization.
// TanStack Query = Server-state management.

// GOLDEN RULE:
//
// Don't make everything global.
// Don't put everything in Redux.
// Don't use Context for every problem.
// Don't duplicate the same state unnecessarily.
//
// Choose the simplest architecture that solves the problem
// and remains maintainable as the application grows.
