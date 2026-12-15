// 1. MICROFRONTEND ARCHITECTURE

// WHAT?
// Microfrontend = Dividing one large frontend into smaller, independently developed frontend applications.

// EXAMPLE:
// E-commerce application:

// Main application
//    |
//    |-- Product frontend
//    |-- Cart frontend
//    |-- Payment frontend
//    |-- Admin frontend

// Each frontend can be developed and deployed independently.

// WHY?
// - Large applications.
// - Multiple development teams.
// - Independent deployments.
// - Independent scaling and maintenance.

// TOOLS:
// Module Federation, single-spa.

// WHEN?
// Large applications with multiple teams.

// IMPORTANT:
// Don't use microfrontends for every small React application. They introduce additional complexity.

// 2. STATE NORMALIZATION

// WHAT?
// Store complex data in a flat structure instead of deeply nested objects.

// WITHOUT NORMALIZATION:

// const state = {
//     users: [
//         {
//             id: 1,
//             name: "Altaf",
//             orders: [
//                 { id: 101, product: "Laptop" }
//             ]
//         }
//     ]
// };

// PROBLEM:
// Same user or product information might be duplicated in multiple places.

// WITH NORMALIZATION:

// const state = {
//     users: {
//         1: { id: 1, name: "Altaf" }
//     },

//     orders: {
//         101: { id: 101, userId: 1, product: "Laptop" }
//     }
// };

// WHY?
// - Avoid duplicate data.
// - Easier updates.
// - Easier data lookup.
// - Better management of relationships.

// WHEN?
// Complex Redux state with related entities.

// IMPORTANT:
// Redux Toolkit provides createEntityAdapter() to manage normalized data.

// 3. CACHING STRATEGY

// WHAT?
// Caching = Temporarily storing data so we don't fetch the same data repeatedly.

// EXAMPLE:
// User opens product page.
// API fetches products.
// User visits another page and comes back.

// Without caching:
// API may fetch products again.

// With caching:
// Previously fetched products can be reused.

// TYPES:

// 1. MEMORY CACHE:
// Data stored in application memory.

// 2. LOCALSTORAGE:
// Data remains after browser refresh.

// 3. SESSIONSTORAGE:
// Data remains during the browser tab session.

// 4. HTTP CACHE:
// Browser can reuse cached HTTP responses.

// 5. SERVER-STATE CACHE:
// Tools manage API response caching.

// TOOLS:
// RTK Query, TanStack Query.

// WHEN?
// Product listings, user profiles, dashboard data.

// IMPORTANT:
// Cached data can become outdated.
// Use invalidation, refetching and expiration strategies.

// Don't store sensitive information carelessly in browser storage.

// 4. DEPENDENCY INJECTION (DI)
// WHAT?
// Instead of creating a dependency inside a function, provide that dependency from outside.

// WITHOUT DI:

// function getUsers() {
//     const api = new ApiService();
//     return api.get("/users");
// }

// PROBLEM:
// Function is tightly connected to ApiService.

// WITH DI:

// function getUsers(api) {
//     return api.get("/users");
// }

// const api = new ApiService();

// getUsers(api);

// WHY?
// - Less dependency between modules.
// - Easier testing.
// - Easier replacement of services.
// - Better maintainability.

// WHEN?
// When different components or services need interchangeable dependencies.

// IMPORTANT:
// React doesn't have built-in Angular-style dependency injection. Props, Context and custom hooks can help provide dependencies.

// 5. AUTHENTICATION ARCHITECTURE

// WHAT?
// Authentication = Verifying WHO the user is.

// AUTHORIZATION = Checking WHAT the user is allowed to do.

// BASIC FLOW:

// 1. User enters email and password.
// 2. React sends credentials to backend.
// 3. Backend verifies credentials.
// 4. Backend creates a session or token.
// 5. Browser receives authentication information.
// 6. Protected pages check authentication.
// 7. Backend checks authorization for protected operations.

// REACT EXAMPLE:

// function ProtectedRoute({ children }) {
//     const { user, loading } = useAuth();

//     if (loading) return <p>Loading...</p>;

//     if (!user) return <Navigate to="/login" />;

//     return children;
// }

// USAGE:

// <Route
//     path="/dashboard"
//     element={
//         <ProtectedRoute>
//             <Dashboard />
//         </ProtectedRoute>
//     }
// />

// IMPORTANT SECURITY:

// - Validate permissions on the backend.
// - Never trust frontend route protection alone.
// - Prefer secure, HttpOnly cookies for session credentials
//   when using cookie-based authentication.
// - Protect cookie-based requests against CSRF.
// - Use HTTPS.
// - Handle expired sessions.

// IMPORTANT:
// Hiding a button in React does NOT secure the API. Backend must verify permissions.

// 6. PERFORMANCE OPTIMIZATION

// WHAT?
// Making the React application faster and more responsive.

// A. REACT.MEMO
// Prevents unnecessary component re-rendering when props remain unchanged.
// export default React.memo(ProductCard);

// B. USEMEMO

// Caches the result of an expensive calculation.

// const total = useMemo(() => {
//     return products.reduce((sum, item) => sum + item.price, 0);
// }, [products]);

// C. USECALLBACK

// Caches a function reference between renders.

// const handleClick = useCallback(() => {
//     console.log("Clicked");
// }, []);

// D. LAZY LOADING

// Loads components only when required.

// const Dashboard = lazy(() => import("./Dashboard"));

// E. VIRTUALIZATION

// Renders only visible items instead of thousands of items.

// Example:
// Display 20 visible rows instead of rendering 10,000 rows.

// TOOLS:
// react-window, TanStack Virtual.

// F. DEBOUNCING

// Waits until the user stops typing before executing a function.

// Example:
// Search API runs after the user stops typing for 500ms.

// G. THROTTLING

// Limits how frequently a function executes.

// Example:
// Execute scroll handler at most once every 200ms.

// IMPORTANT:
// Optimize only when necessary. Measure performance before optimizing.


// 7. TESTING ARCHITECTURE

// WHAT?
// Testing checks whether application functionality works.

// TYPES:

// 1. UNIT TESTING:
// Test one small function or component.

// Example:
// Check whether calculateTotal() returns the correct amount.

// 2. INTEGRATION TESTING:
// Check whether multiple components or modules work together.

// Example:
// Login form + API interaction.

// 3. END-TO-END TESTING (E2E):
// Test complete user journeys.

// Example:
// Login -> Add product -> Cart -> Checkout.

// TOOLS:

// Jest / Vitest = Unit and integration testing.
// React Testing Library = React component testing.
// Playwright / Cypress = E2E testing.

// IMPORTANT:
// Unit = Individual functionality.
// Integration = Connected functionalities.
// E2E = Complete application flow.
