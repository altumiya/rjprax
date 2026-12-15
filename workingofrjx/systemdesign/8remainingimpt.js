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

// 8. CI/CD ARCHITECTURE

// WHAT?
// CI/CD automates testing, building and deploying applications.

// CI = Continuous Integration.

// Developer pushes code to GitHub.
//       |
//       v
// Automated tests run.
//       |
//       v
// Build application.
//       |
//       v
// Check whether everything works.

// CD = Continuous Delivery / Deployment.

// After successful checks:
// Application is prepared for deployment or automatically deployed.

// EXAMPLE:
// Developer pushes code to GitHub.
// GitHub Actions runs tests and builds React application.
// Successful build is deployed to hosting.

// TOOLS:
// GitHub Actions, Jenkins, GitLab CI/CD.

// WHY?
// - Reduce manual work.
// - Catch errors early.
// - Faster releases.
// - Consistent deployment.

// 9. ACCESSIBILITY (A11Y)

// WHAT?
// Making applications usable by people with different abilities and assistive technologies.

// IMPORTANT PRACTICES:

// 1. Use semantic HTML.

// GOOD:
// <button>Submit</button>

// BAD:
// <div onClick={submit}>Submit</div>

// 2. Add labels to inputs.

// <label htmlFor="email">Email</label>
// <input id="email" type="email" />

// 3. Add alt text to meaningful images.

// <img src="product.jpg" alt="Black leather bag" />

// 4. Support keyboard navigation.

// 5. Maintain sufficient color contrast.

// 6. Use ARIA attributes when necessary.

// WHY?
// Better usability, accessibility and application quality.

// 10. ERROR MONITORING & LOGGING

// WHAT?
// Monitoring helps identify errors occurring in production.

// EXAMPLE:

// User reports that checkout is not working.

// Error monitoring helps developers identify:
// - What error occurred.
// - Which page caused it.
// - Which operation failed.
// - Relevant debugging information.

// TOOLS:
// Sentry, LogRocket.

// IMPORTANT:
// - Never log passwords or sensitive tokens.
// - Show user-friendly error messages.
// - Keep detailed debugging information in secure logs.

// React Error Boundary:
// Catches errors during rendering in child components.

// API error handling:
// Handles failed network requests and server responses.

// IMPORTANT:
// Error boundaries do not catch every error, such as ordinary asynchronous errors or event-handler errors.

// 11. FRONTEND SECURITY

// IMPORTANT SECURITY PRACTICES:

// 1. XSS:
// Cross-Site Scripting.
// Prevent untrusted JavaScript/HTML from executing.

// React escapes normal text automatically. Be careful with dangerouslySetInnerHTML.

// 2. CSRF:
// Cross-Site Request Forgery. Protect cookie-authenticated requests.

// 3. HTTPS:
// Encrypt communication between browser and server.

// 4. INPUT VALIDATION:
// Validate user input on frontend AND backend.

// 5. AUTHORIZATION:
// Backend must verify user permissions.

// 6. SECRET MANAGEMENT:
// Never expose private API keys or secrets in React.

// 7. DEPENDENCY SECURITY:
// Regularly check and update vulnerable packages.

// 12. DEPLOYMENT ARCHITECTURE

// WHAT?
// Deployment means making the application available to users.

// BASIC FLOW:

// React source code
//       |
//       v
// npm run build
//       |
//       v
// Production build (dist folder in Vite)
//       |
//       v
// Hosting platform
//       |
//       v
// Users access application.

// EXAMPLES OF HOSTING:
// Vercel, Netlify, Hostinger.

// IMPORTANT:

// - Configure production environment variables.
// - Configure domain and HTTPS.
// - Configure React Router fallback to index.html
//   for SPA routes.
// - Configure backend API URL.
// - Use proper CORS settings on the backend.
// - Test the production build.

// FINAL QUICK REVISION

// MICROFRONTEND = Multiple independently developed frontends.
// NORMALIZATION = Store related data in a flat structure.
// CACHING = Reuse previously fetched data.
// DEPENDENCY INJECTION = Provide dependencies from outside.
// AUTHENTICATION = Verify user identity.
// AUTHORIZATION = Verify user permissions.
// MEMOIZATION = Reuse previously calculated results.
// VIRTUALIZATION = Render only visible list items.
// DEBOUNCING = Execute after user stops an action.
// THROTTLING = Limit execution frequency.
// UNIT TEST = Test individual functionality.
// INTEGRATION TEST = Test connected modules.
// E2E TEST = Test complete user journeys.
// CI/CD = Automate testing, building and deployment.
// ACCESSIBILITY = Make applications usable by everyone.
// MONITORING = Track production errors.
// SECURITY = Protect application and user data.
// DEPLOYMENT = Make application available to users.

// REACT RECONCILIATION

// WHAT?
// Reconciliation is the process React uses to compare the previous UI tree with the new UI tree.

// WHY?
// To identify what changed and update only the necessary parts of the DOM instead of rebuilding everything.

// HOW IT WORKS:
// 1. State or props change.
// 2. React renders the component again.
// 3. React compares the new element tree with the previous tree.
// 4. Reconciliation identifies necessary changes.
// 5. Commit phase applies those changes to the DOM.

// EXAMPLE: RECONCILIATION WITH STATE AND KEYS

function FruitList() {
  const [fruits, setFruits] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Banana" }
  ]);

  function addFruit() {
    setFruits(prev => [
      { id: 3, name: "Mango" },
      ...prev
    ]);
  }

  return (
    <>
      <button onClick={addFruit}>Add Fruit</button>

      {fruits.map(fruit => (
        <h2 key={fruit.id}>{fruit.name}</h2>
      ))}
    </>
  );
}

// BEFORE:
// Apple, Banana

// AFTER:
// Mango, Apple, Banana

// WHAT DOES REACT DO?
// 1. Renders the new element tree.
// 2. Compares it with the previous tree.
// 3. Uses keys to identify existing list elements.
// 4. Identifies Mango as a new element.
// 5. Commits the necessary DOM changes.

// Existing Apple and Banana elements retain their identity.

// IMPORTANT RECONCILIATION RULES

// 1. SAME ELEMENT TYPE:
// React generally reuses the existing element/component and updates changed properties.

// 2. DIFFERENT ELEMENT TYPE:
// React replaces the old component and resets its subtree.

// Example:
// <Profile /> changes to <Login />.
// Different component types = Old component unmounts, new component mounts.

// 3. KEYS:
// Help React identify list elements between renders. Stable keys help preserve the correct component identity.

// 4. STATE PRESERVATION:
// State is preserved when component type, position and key identify the same component in the UI tree.
// Changing its key can reset its state.

// RENDERING VS RECONCILIATION VS COMMIT

// RENDER:
// React calculates the next UI.

// RECONCILIATION:
// React determines what changed between UI trees.

// COMMIT:
// React applies necessary changes to the DOM.

// REMEMBER:
// Reconciliation helps React update the UI efficiently.
// It does NOT mean React recreates the entire DOM after every state or props change.
