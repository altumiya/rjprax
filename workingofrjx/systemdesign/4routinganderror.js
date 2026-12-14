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
