// 1. REACT ROUTING

// Routing = Displays a page based on the URL.
// React Router enables navigation without full page reload.

// /             → Home
// /login        → Login
// /products     → Products
// /products/101 → Product Details
// /cart         → Cart

// 2. REACT ROUTER MODES

// Declarative → BrowserRouter, Routes, Route (basic routing).
// Data        → createBrowserRouter, RouterProvider (loaders, actions, errors).
// Framework   → Advanced routing and server-side capabilities.

// MERN + Vite → Start with Declarative Mode.

// React Router v7 uses "react-router".
// Older v6 tutorials commonly use "react-router-dom".

// 3. FOLDER STRUCTURE & FEATURE-BASED ROUTING

// src/
// ├── app/
// │   └── AppRoutes.jsx
// ├── features/
// │   ├── auth/
// │   ├── products/
// │   └── cart/
// ├── layouts/
// │   ├── MainLayout.jsx
// │   └── AdminLayout.jsx
// └── components/
//     ├── PageLoader.jsx
//     └── NotFound.jsx

// Feature-based routing = Keep related pages and routes together.
// Benefits = Organisation, maintenance and scalability.

// 4. BASIC ROUTING & NAVIGATION

// main.jsx
// <BrowserRouter><App /></BrowserRouter>

// AppRoutes.jsx
// <Routes>
//   <Route path="/" element={<Home />} />
//   <Route path="/login" element={<Login />} />
//   <Route path="/products" element={<Products />} />
//   <Route path="*" element={<NotFound />} />
// </Routes>

// BrowserRouter → Enables browser routing.
// Routes        → Holds routes.
// Route         → Connects URL to component.

// <Link to="/cart">Cart</Link>
// → Internal navigation without full reload.

// useNavigate() → Navigate programmatically.
// navigate("/cart");

// Use Link instead of <a> for internal navigation.

// 5. ROUTE GROUPING & NESTED ROUTING

// Group routes by purpose:
// Auth → Login, Register.
// User → Profile, Orders.
// Admin → Dashboard, Users.

// Nested routing = Child routes inside a parent layout.

// <Route path="/dashboard" element={<DashboardLayout />}>
//   <Route index element={<DashboardHome />} />
//   <Route path="profile" element={<Profile />} />
//   <Route path="settings" element={<Settings />} />
// </Route>

// DashboardLayout:
// <><Navbar /><Sidebar /><Outlet /></>

// Outlet  → Displays matching child page.
// index   → Default child page.
// Layout  → Shared UI across child pages.

// Pathless routes group routes without adding URL segments.

// 6. DYNAMIC & QUERY PARAMETERS

// DYNAMIC PARAMETER:
// /products/101

// <Route path="/products/:id" element={<ProductDetails />} />
// const { id } = useParams();

// id = "101" (string).

// QUERY PARAMETER:
// /products?category=mobile&page=2

// const [searchParams, setSearchParams] = useSearchParams();

// searchParams.get("category");
// searchParams.get("page");

// setSearchParams({ category: "laptop", page: "1" });

// Route params → Identify resources.
// Query params → Search, filter, sort and pagination.

// 7. LINK VS NAVLINK

// Link    → Normal navigation.
// NavLink → Navigation + active route detection.

// <NavLink
//   to="/products"
//   className={({ isActive }) => isActive ? "active" : ""}
// >
//   Products
// </NavLink>

// Useful for active navbar/sidebar highlighting.

// 8. REDIRECT & LOCATION

// <Navigate to="/login" replace />
// → Redirects to another route.

// useNavigate() → Navigate after an event.
// useLocation() → Read current URL and navigation state.

// replace → Replaces current browser history entry.

// Examples:
// Login redirect, logout, payment success, returning users to their original page.

// 9. PROTECTED & ROLE-BASED ROUTES

// Protected route = Restricts access to authenticated users.

// function ProtectedRoute() {
//   const isLoggedIn = true;

//   return isLoggedIn
//     ? <Outlet />
//     : <Navigate to="/login" replace />;
// }

// Admin → Admin pages.
// User  → User pages.

// IMPORTANT:
// Frontend protection is NOT security.
// Backend must independently verify authentication and permissions.

// 10. ROUTE ERROR HANDLING

// Handles errors during route rendering, loaders or actions.

// 404 → Page/resource not found.
// Route error → Loader/action/rendering failure.
// Component error → Component crashes.
// API error → API request fails.
// Event error → Click/submit handler fails.

// 404 PAGE:
// <Route path="*" element={<NotFound />} />

// path="*" → Matches unmatched URLs.

// 11. ERROR BOUNDARIES

// Error Boundary = Displays fallback UI when rendering fails.

// DATA ROUTER:
// createBrowserRouter([
//   {
//     path: "/",
//     Component: Home,
//     errorElement: <RouteError />
//   }
// ]);

// useRouteError() → Reads route error.

// Root error boundary → Safety net for the application.
// Nested boundaries → Nearest matching boundary handles error.

// IMPORTANT:
// Error boundaries don't automatically catch ordinary event-handler or asynchronous errors.

// Use try/catch for API and event errors.
// Don't use error boundaries for normal form validation.

// 12. LOADER & USELOADERDATA

// Loader = Fetches route data before rendering.

// {
//   path: "/products",
//   loader: async () => {
//     const res = await fetch("/api/products");
//     if (!res.ok) throw new Error("Failed");
//     return res.json();
//   },
//   Component: Products
// }

// const products = useLoaderData();

// Loader       → Fetches route data.
// useLoaderData → Reads loader data.

// Data Router feature only.

// 13. ACTIONS & FORMS
// Action = Handles data-changing operations.
// Create, update, delete, form submission.

// {
//   path: "/products",
//   action: async ({ request }) => {
//     const data = await request.formData();
//     return createProduct(data);
//   }
// }

// <Form method="post">
//   <input name="productName" />
//   <button type="submit">Add</button>
// </Form>

// Loader → READ data.
// Action → CHANGE data.

// Successful actions can automatically revalidate affected loader data.

// 14. FETCHER

// useFetcher() = Loads/submits data without navigation.

// const fetcher = useFetcher();

// fetcher.Form → Submit without page navigation.
// fetcher.state → idle, loading, submitting.

// Useful for:
// Add to cart, favourites, inline editing.

// Form    → Often used when submission navigates.
// Fetcher → Submission without navigation.

// 15. LAZY LOADING

// Lazy loading = Loads component code when required.

// import { lazy } from "react";

// const Products = lazy(() => import("./Products"));

// Benefits:
// Smaller initial bundle.
// Faster initial loading.
// Less unnecessary JavaScript.

// Dynamically imported components normally need a default export.

// 16. SUSPENSE

// Suspense = Displays fallback while supported content loads.

// import { lazy, Suspense } from "react";

// const Products = lazy(() => import("./Products"));

// <Suspense fallback={<PageLoader />}>
//   <Products />
// </Suspense>

// React.lazy works with Suspense.

// IMPORTANT:
// Normal useEffect API fetching doesn't automatically activate Suspense.

// 17. LAZY LOADING WITH REACT ROUTER

// React.lazy → Loads React components.

// route.lazy → Loads Data Router route modules.

// {
//   path: "/products",
//   lazy: () => import("./features/products/productRoute")
// }

// Route module can provide: Component, Loader, Action, ErrorBoundary.

// route.lazy is a Data Router feature.

// 18. PENDING UI & LOADING STATES

// useNavigation() → Tracks route navigation/submission.

// navigation.state:
// idle        → Nothing happening.
// loading     → Route loading.
// submitting  → Form submission.

// useFetcher() → Tracks independent fetcher operations.

// Suspense → Waits for supported content/code.
// useNavigation → Tracks router navigation state.

// 19. SCROLL RESTORATION

// Restores scroll position during navigation.

// Data Router:
// <ScrollRestoration />

// Useful for product listings and long pages.

// 20. BLOCKING NAVIGATION

// useBlocker() → Prevents navigation when necessary.

// Example:
// User edits a form and tries leaving without saving.

// Useful for unsaved forms and multi-step processes.

// 21. ROUTE TESTING

// Test:
// - Correct pages and navigation.
// - Protected route redirects.
// - 404 and error boundaries.
// - Nested routes.
// - Direct URL access.

// Tools:
// React Testing Library.
// MemoryRouter → In-memory routing for testing.
// createMemoryRouter → Data Router testing.

// 22. DEPLOYMENT & ROUTING

// Problem:
// /products works internally but refresh returns 404.

// Reason:
// Hosting server doesn't recognise React routes.

// Solution:
// Configure SPA fallback/rewrite to serve index.html.

// /api/* → Backend.
// Other frontend routes → React application.

// Test direct URL access and refresh after deployment.

// 23. BEST PRACTICES

// 1. Organise routes feature-wise.
// 2. Use nested routes for shared layouts.
// 3. Use Outlet for child pages.
// 4. Use index routes for default pages.
// 5. Use dynamic params for IDs.
// 6. Use query params for filters/search.
// 7. Use NavLink for active navigation.
// 8. Protect routes; verify permissions on backend.
// 9. Create 404 and root error handling.
// 10. Keep API and route errors separate.
// 11. Lazy-load large pages when useful.
// 12. Provide loading UI.
// 13. Use loaders/actions when appropriate.
// 14. Test navigation and deployment.
// 15. Avoid unnecessary complexity.


// 24. IMPORTANT DIFFERENCES

// BrowserRouter   → Enables routing.
// Routes          → Holds route definitions.
// Route           → Defines a page.
// Link            → Navigates.
// NavLink         → Navigates + active state.
// useNavigate     → Programmatic navigation.
// Navigate        → Redirect.
// useParams       → Reads route parameters.
// useSearchParams → Reads query parameters.
// useLocation     → Reads current location.
// Outlet          → Displays child routes.
// lazy            → Loads components dynamically.
// Suspense        → Displays loading fallback.
// loader          → Fetches route data.
// action          → Changes route data.
// useLoaderData   → Reads loader data.
// useFetcher      → Performs operations without navigation.
// useNavigation   → Tracks navigation state.
// errorElement    → Route error fallback.
// useRouteError   → Reads route error.
// ScrollRestoration → Restores scroll position.


// FINAL SUMMARY

// Routing       → WHERE to go.
// Grouping      → HOW routes are organised.
// Outlet        → WHERE child pages appear.
// Loader        → WHAT data to fetch.
// Action        → HOW to change data.
// Fetcher       → Data operations without navigation.
// Error Boundary → WHAT to show when rendering fails.
// Lazy Loading  → WHEN component code loads.
// Suspense      → WHAT to show while waiting.
// Pending UI    → Shows navigation progress.
