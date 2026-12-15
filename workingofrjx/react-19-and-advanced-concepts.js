// 1. cache() API

// PURPOSE:
// Caches the result of a function to avoid repeating work.

// Used in React Server Components (RSC), NOT normal client components.

// Example:
// import { cache } from "react";

// const getUser = cache(async (id) => db.user.findById(id));

// If multiple components call getUser(1) during the same server request,
// React can reuse the result instead of repeating the database query.

// IMPORTANT:
// Cache is automatically cleared between server requests. It is not a permanent database or browser cache.

// 2. cacheSignal()

// PURPOSE:
// Returns an AbortSignal connected to the lifetime of React's cache.

// Example:
// import { cacheSignal } from "react";

// await fetch(url, { signal: cacheSignal() });

// When React finishes, abandons or fails server rendering, the signal is aborted and unnecessary work can be cancelled.

// IMPORTANT:
// Currently intended for React Server Components. In client components, it returns null.

// 3. addTransitionType()

// PURPOSE:
// Identifies WHY a React transition happened.

// Example:
// import { startTransition, addTransitionType } from "react";

// startTransition(() => {
//   addTransitionType("navigation");
//   setPage("about");
// });

// React identifies this transition as navigation.

// WHY?
// Different transitions can have different animations.
// For example: navigation, back button, forward button, etc.

// 4. React Performance Tracks

// PURPOSE:
// Helps identify performance problems in React applications.

// Available in React 19.2+.

// HOW TO USE:
// 1. Open Chrome DevTools.
// 2. Open the Performance tab.
// 3. Record your application.
// 4. Inspect React's performance tracks.

// IMPORTANT TRACKS:
// Scheduler  = Shows React's scheduled work and priorities.
// Components = Shows component rendering and effect activity.

// WHY?
// Helps identify slow components, expensive rendering and scheduling delays.

// Available in development and profiling builds.

// 5. useSyncExternalStore()

// PURPOSE:
// Connects React components to data stored OUTSIDE React.

// Examples:
// Redux stores, custom stores and browser APIs.

// SYNTAX:
// useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

// subscribe      = Listen for external store changes.
// getSnapshot    = Read the latest store value.
// getServerSnapshot = Optional initial server value for SSR.

// WHY?
// React automatically updates the component when the external store changes.

// IMPORTANT:
// Redux and other state libraries can use this internally. For normal React component state, use useState.

// 6. useInsertionEffect()

// PURPOSE:
// Allows styles to be inserted into the DOM before layout effects run.

// Mainly designed for CSS-in-JS library developers.

// Example:
// useInsertionEffect(() => {
//   // Insert a CSS style element here.
// }, []);

// WHY?
// Ensures dynamically generated styles are available before layout effects measure the page.

// IMPORTANT:
// Normally, React developers should use useEffect or useLayoutEffect instead.
// Do not use it for normal data fetching or state updates.

// 7. useLayoutEffect()

// PURPOSE:
// Runs after DOM updates but BEFORE the browser repaints.

// Example:
// useLayoutEffect(() => {
//   const height = ref.current.getBoundingClientRect().height;
//   console.log(height);
// }, []);

// WHY?
// Allows us to measure DOM elements before users see the screen.

// USE CASES:
// Measuring element height or width.
// Positioning tooltips and popups.
// Preventing visible layout jumps.

// DIFFERENCE:
// useEffect       = Runs after the browser paints (usually).
// useLayoutEffect = Runs before browser repaint.

// IMPORTANT:
// Prefer useEffect when possible because useLayoutEffect blocks browser painting and can affect performance.

// 8. StrictMode

// PURPOSE:
// Helps find common bugs during development.

// Example:
// <StrictMode>
//   <App />
// </StrictMode>

// WHAT DOES IT CHECK?
// 1. Runs component rendering an extra time.
// 2. Runs Effect setup + cleanup an extra time.
// 3. Tests ref callback cleanup.
// 4. Checks deprecated APIs.

// WHY DOES useEffect SOMETIMES RUN TWICE?

// Development example:
// Setup -> Cleanup -> Setup.

// WHY?
// React checks whether our Effect correctly cleans up subscriptions, timers and event listeners.

// IMPORTANT:
// These additional checks are development-only. They do NOT mean production Effects run twice.

// Do not remove StrictMode just to hide the problem. Fix missing cleanup or impure rendering instead.

// 9. Hydration and Hydration Errors

// HYDRATION:
// Server first generates HTML.
// Browser receives that HTML.
// React attaches JavaScript functionality to that HTML.

// Example:
// Server HTML: <h1>Hello</h1>
// Client React: <h1>Hello</h1>

// Both initial outputs should match.

// HYDRATION ERROR:
// Happens when server HTML does not match the browser's initial React output.

// COMMON REASONS:
// 1. Using Date.now() or Math.random() during rendering.
// 2. Using window or localStorage to generate different HTML.
// 3. Different server/client data.
// 4. Invalid HTML nesting.

// SOLUTION:
// Make initial server and client output identical. Load browser-only data after hydration when appropriate.

// IMPORTANT:
// Mainly relevant to SSR/SSG applications like Next.js.
// Normal Vite client-rendered apps do not hydrate server HTML.

// 10. Error Boundaries

// PURPOSE:
// Catch errors during rendering in child components and display fallback UI instead of crashing that UI section.

// Example:
// <ErrorBoundary fallback={<h2>Something went wrong!</h2>}>
//   <Profile />
// </ErrorBoundary>

// WHY?
// If Profile crashes, React displays fallback UI.

// IMPLEMENTATION:
// Traditionally implemented using a class component:
// 1. static getDerivedStateFromError()
// 2. componentDidCatch()

// IMPORTANT:
// Error Boundaries do NOT normally catch:
// 1. Event handler errors.
// 2. Errors in setTimeout or other async callbacks.
// 3. Server-side rendering errors.
// 4. Errors inside the boundary itself.

// A try/catch around JSX rendering is NOT a replacement.

// 11. Server Actions and Security

// SERVER FUNCTION:
// An asynchronous function that executes on the server.

// "use server" marks a function as a Server Function in a supported React Server Components environment.

// SERVER ACTION:
// A Server Function used for an action, such as form submission.

// Example:
// "use server";

// export async function createUser(formData) {
//   // Validate input.
//   // Verify logged-in user.
//   // Check user permissions.
//   // Save data in database.
// }

// CLIENT:
// <form action={createUser}>
//   <input name="username" />
//   <button type="submit">Save</button>
// </form>

// FLOW:
// User submits form.
//     ↓
// Request goes to server.
//     ↓
// Server Function executes.
//     ↓
// Validation and authorization.
//     ↓
// Database operation.

// SECURITY RULES:
// 1. Never trust client input.
// 2. Always validate data on the server.
// 3. Check authentication (WHO is the user?).
// 4. Check authorization (WHAT can the user do?).
// 5. Never expose secrets or database credentials.

// IMPORTANT:
// Treat Server Actions like public API endpoints.
// Hiding a button does NOT provide security.

// MERN NOTE:
// You can achieve similar functionality using
// React forms + Express API + MongoDB.
// React Server Actions are not required for MERN.

// 12. React Compiler Limitations

// PURPOSE:
// Automatically optimizes React code using memoization.

// Previously, developers manually used:
// React.memo()
// useMemo()
// useCallback()

// React Compiler can automatically optimize many components, calculations and function references.

// IMPORTANT LIMITATIONS:
// 1. Code must follow the Rules of React.
// 2. Compiler can skip code it cannot safely optimize.
// 3. It cannot fix incorrect application logic.
// 4. It cannot automatically optimize slow API responses or database queries.
// 5. It does not guarantee every unnecessary render disappears.

// WHY USE useMemo / useCallback / React.memo?
// They can still be useful when precise manual control is needed.

// React Compiler is an optimization tool, not a replacement for writing good React code.

// 13. React DevTools

// PURPOSE:
// Helps debug React components and inspect performance.

// Install React Developer Tools browser extension.

// TWO IMPORTANT TABS:

// COMPONENTS:
// Inspect component hierarchy.
// Inspect props.
// Inspect state.
// Inspect context and hooks.

// PROFILER:
// Record component rendering.
// Identify unnecessary or expensive renders.
// Compare rendering performance between commits.

// WHY?
// Helps understand which components render and
// where performance problems occur.

// 14. React Testing

// PURPOSE:
// Checks whether components behave correctly.

// IMPORTANT TEST TYPES:

// 1. UNIT TESTING:
//    Test one small function or component.

// 2. INTEGRATION TESTING:
//    Test multiple components working together.

// 3. USER INTERACTION TESTING:
//    Test clicking, typing, submitting forms, etc.

// POPULAR TOOLS:
// Vitest / Jest       = Test runners.
// React Testing Library = Test React components.
// user-event          = Simulate realistic user interactions.

// EXAMPLE:
// render(<Login />);
// await user.click(screen.getByRole("button", { name: "Login" }));

// WHY?
// Ensures components work correctly and prevents existing functionality from breaking after changes.

// IMPORTANT:
// Test what users see and do, not just internal implementation.

// 15. React Accessibility (A11Y)

// PURPOSE:
// Makes applications usable by people with different abilities.

// IMPORTANT PRACTICES:

// 1. SEMANTIC HTML:
// Use proper elements like button, nav, header, main and form.

// 2. KEYBOARD NAVIGATION:
// Users should operate controls using Tab, Enter, Space and arrows.

// 3. LABELS:
// Every form input should have an understandable label.

// 4. ALT TEXT:
// Describe meaningful images using the alt attribute.

// 5. ARIA:
// Provides additional accessibility information when native HTML semantics are insufficient.

// 6. FOCUS MANAGEMENT:
// Move focus appropriately when opening modals, closing dialogs or changing important UI.

// 7. CONTRAST:
// Ensure text is readable against its background.

// EXAMPLE:
// <label htmlFor="email">Email</label>
// <input id="email" type="email" />

// GOOD:
// <button onClick={handleClick}>Submit</button>

// BAD:
// <div onClick={handleClick}>Submit</div>

// WHY?
// Accessibility helps keyboard users, screen reader users and people with different disabilities.

// IMPORTANT:
// Prefer semantic HTML before adding ARIA attributes.
