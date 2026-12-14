/*
REACT ROUTER COMPLETE GUIDE

1. WHAT IS REACT ROUTER?
- React Router is a library used to navigate between different pages/components in a React application.
- React itself does not provide built-in routing.
- It allows us to create multiple pages without refreshing the entire browser.

Example:

  /             -> Home page
  /about        -> About page
  /contact      -> Contact page
  /products     -> Products page
  /products/10  -> Particular product page

IMPORTANT:

- React Router provides SPA navigation.
- SPA = Single Page Application.
- Only the required component changes.
- The browser does not reload the entire page.

Install:

  npm install react-router

  // React Router v6 projects commonly use:
  // npm install react-router-dom

2. BASIC SETUP

main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);

EXPLANATION:

- BrowserRouter enables routing in our application.
- It uses the browser's URL.
- Wrap your application with BrowserRouter.
- Components inside it can use React Router features.

NOTE:
- BrowserRouter should generally be used only once around the application.

3. BASIC ROUTING

App.jsx

import { Routes, Route } from "react-router";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

function App() {

  return (

    <Routes>

      <Route path="/" element={<Home />} />

      <Route path="/about" element={<About />} />

      <Route path="/contact" element={<Contact />} />

    </Routes>

  );

}

EXPLANATION:

BrowserRouter:
- Enables routing.

Routes:
- Contains all route definitions.
- Finds the route matching the current URL.

Route:
- Defines an individual route.

path:
- Defines the URL.

element:
- Defines which component should appear.

Example:

  /about

  React Router displays <About />.

IMPORTANT:

- Routes is not the same as Route.
- Routes is the parent container.
- Route defines an individual URL.

4. LINK VS ANCHOR TAG

NORMAL HTML:

<a href="/about">About</a>

PROBLEM:

- Normal anchor navigation can reload the page.

REACT ROUTER:

import { Link } from "react-router";

<Link to="/about">About</Link>

EXPLANATION:

- Link navigates without a full page reload.
- to defines the destination URL.
- It provides SPA navigation.

IMPORTANT:

- Prefer Link instead of <a> for internal navigation.
- Normal <a> is appropriate for external websites.

5. NAVLINK

NavLink is similar to Link.

BUT:

- NavLink knows whether its destination is active.
- It automatically adds an active class.

Example:

import { NavLink } from "react-router";

<NavLink to="/">Home</NavLink>

<NavLink to="/about">About</NavLink>

DEFAULT BEHAVIOUR:

- When /about is active, NavLink automatically receives the class "active".

CSS:

.active {
  color: red;
  font-weight: bold;
}

DYNAMIC ACTIVE CLASS:

<NavLink
  to="/about"
  className={({ isActive }) =>
    isActive ? "active" : ""
  }
>
  About
</NavLink>

EXPLANATION:

isActive:
- true when the link matches the current route.
- false when it doesn't.

DYNAMIC INLINE STYLE:

<NavLink
  to="/about"
  style={({ isActive }) => ({
    color: isActive ? "red" : "black"
  })}
>
  About
</NavLink>

END:

- Link = Normal navigation.
- NavLink = Navigation with active-state information.

6. HEADER AND FOOTER

PROBLEM:

If we write Header and Footer inside every page,we have to repeat the same code.

SOLUTION:

Create a common layout.

Layout.jsx

import { Outlet } from "react-router";

function Layout() {

  return (

    <>

      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />

    </>

  );

}
export default Layout;

EXPLANATION:

- Header appears on every page using this layout.
- Footer appears on every page using this layout.
- Outlet displays the currently matched child route.

IMPORTANT:

Outlet is like a placeholder.

The child component appears exactly where we write <Outlet />.

Example:

Header
Home page
Footer

When navigating to About:

Header
About page
Footer

7. NESTED ROUTES

Nested routes mean placing routes inside other routes.

Example:

/dashboard
/dashboard/profile
/dashboard/settings

App.jsx

import { Routes, Route } from "react-router";

<Routes>

  <Route path="/dashboard" element={<Dashboard />}>

    <Route path="profile" element={<Profile />} />

    <Route path="settings" element={<Settings />} />

  </Route>

</Routes>

Dashboard.jsx

import { Outlet } from "react-router";

function Dashboard() {

  return (

    <>

      <h1>Dashboard</h1>

      <Outlet />

    </>

  );

}

EXPLANATION:

When URL is:

/dashboard/profile

React Router renders:

Dashboard component
    |
    |-- Dashboard heading
    |
    |-- Profile component inside Outlet

IMPORTANT:

- Child routes are written inside parent Route.
- Child paths are relative by default.
- Do not start child paths with / unless
  you intentionally want an absolute path.
- Parent must contain Outlet to display children.

WITHOUT OUTLET:

- Parent can render.
- Child route content will not appear.

8. LAYOUT ROUTES

A layout route provides common UI to multiple pages.

Example:

App.jsx

<Routes>

  <Route element={<Layout />}>

    <Route path="/" element={<Home />} />

    <Route path="/about" element={<About />} />

    <Route path="/contact" element={<Contact />} />

  </Route>

</Routes>

Layout.jsx

function Layout() {

  return (

    <>
      <Header />

      <Outlet />

      <Footer />
    </>

  );

}

EXPLANATION:

- Layout has no path.
- It groups multiple routes.
- Every child shares the same layout.
- Outlet displays the matching child.

IMPORTANT:

There are two common layout approaches:

1. Path-based layout:

<Route path="/" element={<Layout />}>

2. Pathless layout:

<Route element={<Layout />}>

Pathless layout:
- Does not add a URL segment.
- Only provides a shared component structure.

You can create multiple layouts.

Example:

PublicLayout:
- Home
- About
- Contact

AdminLayout:
- Dashboard
- Users
- Settings

9. INDEX ROUTES

Index routes are the default child routes.

Example:

<Routes>

  <Route path="/dashboard" element={<Dashboard />}>

    <Route index element={<DashboardHome />} />

    <Route path="profile" element={<Profile />} />

    <Route path="settings" element={<Settings />} />

  </Route>

</Routes>

EXPLANATION:

When URL is:

/dashboard

DashboardHome appears inside Outlet.

When URL is:

/dashboard/profile

Profile appears inside Outlet.

IMPORTANT:

- index means the default child page.
- Index routes do not have their own path.
- An index route cannot have children.
- An index route is mutually exclusive with a path
  on the same Route.

Think:

/dashboard          -> DashboardHome
/dashboard/profile  -> Profile
/dashboard/settings -> Settings

10. DYNAMIC ROUTES

Dynamic routes are used when URL values can change.

Example:

/users/1
/users/2
/users/100

Instead of creating 100 routes:

<Route path="/users/1" element={<User />} />

<Route path="/users/2" element={<User />} />

Use:

<Route path="/users/:id" element={<User />} />

EXPLANATION:

:id is a dynamic URL parameter.

To access it:

import { useParams } from "react-router";

function User() {

  const { id } = useParams();

  return <h1>User ID: {id}</h1>;

}

RESULT:

/users/10

id = "10"

IMPORTANT:

- Dynamic parameters start with :
- useParams() reads URL parameters.
- URL parameters are strings.
- Convert them to numbers when required.

Example:

const userId = Number(id);

11. MULTIPLE DYNAMIC PARAMETERS

Example URL:

/users/10/posts/50

Route:

<Route
  path="/users/:userId/posts/:postId"
  element={<Post />}
/>

Component:

function Post() {

  const { userId, postId } = useParams();

  return (

    <>
      <h1>User: {userId}</h1>
      <h1>Post: {postId}</h1>
    </>

  );

}

RESULT:

userId = "10"
postId = "50"

12. OPTIONAL SEGMENTS

Optional segments mean a URL part is not compulsory.

Use ? after a route segment.

Example:

<Route
  path="/products/:category?"
  element={<Products />}
/>

BOTH URLS CAN MATCH:

/products
/products/electronics

EXPLANATION:

:category?
- category is optional.
- If provided, it is available through useParams().
- If not provided, its value is undefined.

Example:

const { category } = useParams();

if (category) {
  console.log(category);
} else {
  console.log("All products");
}

OPTIONAL STATIC SEGMENT:

<Route
  path="/:lang?/about"
  element={<About />}
/>

Matches:

/about
/en/about
/hi/about

IMPORTANT:

- ? makes a segment optional.
- Optional segments are supported in React Router v6.5+.
- Be careful with ambiguous route patterns.

13. PREFIX ROUTES

A prefix means multiple routes share a common URL beginning.

Example:

/admin/dashboard
/admin/users
/admin/settings

A common way to create this is nested routing:

<Route path="/admin" element={<AdminLayout />}>

  <Route path="dashboard" element={<Dashboard />} />

  <Route path="users" element={<Users />} />

  <Route path="settings" element={<Settings />} />

</Route>

RESULT:

/admin/dashboard
/admin/users
/admin/settings

All routes share /admin.

IMPORTANT:

React Router v7 also provides a prefix() helper in its route configuration API.

Example (route configuration API):

import { route, prefix } from "@react-router/dev/routes";

export default [

  ...prefix("admin", [
    route("dashboard", "./routes/dashboard.jsx"),
    route("users", "./routes/users.jsx"),
    route("settings", "./routes/settings.jsx")
  ])

];

EXPLANATION:

- prefix() adds a common URL prefix.
- It does not create a layout component.
- Nested routes and prefix() solve related but
  different problems.

NOTE:
- prefix() belongs to the framework route configuration API.
- It is not a replacement for nested <Route> components.

14. WILDCARD / CATCH-ALL ROUTES

Wildcard routes match remaining URL segments.

Use *

Example:

<Route path="*" element={<NotFound />} />

EXPLANATION:

If no other route matches, NotFound appears.

Example:

/unknown-page
/anything/else

Both can display NotFound.

IMPORTANT:

- Useful for 404 pages.
- Put catch-all routes after normal routes for readability.

15. NAVIGATE PROGRAMMATICALLY

Sometimes we want to navigate using JavaScript instead of clicking a Link.

Use useNavigate().

import { useNavigate } from "react-router";

function Login() {

  const navigate = useNavigate();

  function loginUser() {

    // Perform login logic.

    navigate("/dashboard");

  }

  return (

    <button onClick={loginUser}>
      Login
    </button>

  );

}

EXPLANATION:

navigate("/dashboard"):
- Moves the user to the dashboard.

GO BACK:

navigate(-1);

GO FORWARD:

navigate(1);

REPLACE HISTORY:

navigate("/login", { replace: true });

- replace: true replaces the current history entry.
- Useful after successful login or redirects.

IMPORTANT:

- Link = Navigation through UI.
- NavLink = UI navigation with active state.
- useNavigate = Navigation through JavaScript.

16. REDIRECT USING Navigate

Navigate is a component used to redirect users.

import { Navigate } from "react-router";

<Route
  path="/old-page"
  element={<Navigate to="/new-page" replace />}
/>

EXPLANATION:

When the user visits /old-page,
they are redirected to /new-page.

CONDITIONAL REDIRECT:

function ProtectedRoute() {

  const isLoggedIn = false;

  return isLoggedIn
    ? <Dashboard />
    : <Navigate to="/login" replace />;

}

IMPORTANT:

- Navigate is a component.
- useNavigate is a hook.
- Both can perform navigation.
- Real authentication must be checked securely on the backend as well.

17. useLocation HOOK

useLocation gives information about the current URL.

import { useLocation } from "react-router";

function Page() {

  const location = useLocation();

  console.log(location.pathname);
  console.log(location.search);
  console.log(location.hash);
  console.log(location.state);

  return <h1>Current Page</h1>;

}

EXAMPLE:

URL:

/products?category=shoes#details

pathname = "/products"
search = "?category=shoes"
hash = "#details"

EXPLANATION:

- pathname = URL path.
- search = query string.
- hash = URL hash.
- state = navigation state, if provided.

Useful when we need to know which page is currently open.

18. QUERY PARAMETERS

Query parameters are values after ? in the URL.

Example:

/products?category=shoes&page=2

Use useSearchParams().

import { useSearchParams } from "react-router";

function Products() {

  const [searchParams, setSearchParams] = useSearchParams();

  const category = searchParams.get("category");

  const page = searchParams.get("page");

  return (

    <>
      <h1>{category}</h1>

      <button
        onClick={() => setSearchParams({ page: "3" })}
      >
        Next Page
      </button>
    </>

  );

}

EXPLANATION:

get():
- Reads a query parameter.

setSearchParams():
- Updates query parameters.

IMPORTANT:

Dynamic parameter:

/products/:id

Query parameter:

/products?page=2

Difference:
- Dynamic parameter identifies a resource or route.
- Query parameter usually controls filtering, sorting, searching or pagination.

19. ACTIVE CLASS IN HEADER

Header.jsx

import { NavLink } from "react-router";

function Header() {

  return (

    <header>

      <NavLink to="/">Home</NavLink>

      <NavLink to="/about">About</NavLink>

      <NavLink to="/products">Products</NavLink>

      <NavLink to="/contact">Contact</NavLink>

    </header>

  );

}

CSS:

header {
  display: flex;
  gap: 20px;
}

header a {
  text-decoration: none;
  color: black;
}

header a.active {
  color: red;
  font-weight: bold;
}

IMPORTANT:

- NavLink automatically adds active class.
- You can customize the class using className().
- The root route "/" is specially handled to avoid matching every URL by default.

EXACT MATCH:

<NavLink to="/about" end>
  About
</NavLink>

end:
- Requires the URL to match the destination fully.
- Useful when you don't want a parent link active on its nested routes.

20. RELATIVE NAVIGATION

Example:

<Route path="/dashboard" element={<Dashboard />}>

  <Route path="profile" element={<Profile />} />

  <Route path="settings" element={<Settings />} />

</Route>

Inside Profile:

<Link to="../settings">Settings</Link>

EXPLANATION:

- Relative navigation resolves against the current route hierarchy by default.
- .. moves up one route level.
- Absolute paths start with /.

Example:

<Link to="/dashboard/settings">
  Settings
</Link>

IMPORTANT:

Relative routing can also use relative="path" when you want URL-path-based resolution instead
of route-hierarchy-based resolution.

21. PROTECTED ROUTES

Protected routes restrict access to certain pages.

Example:

function ProtectedRoute() {

  const isLoggedIn = true;

  return isLoggedIn
    ? <Outlet />
    : <Navigate to="/login" replace />;

}

Route setup:

<Routes>

  <Route path="/login" element={<Login />} />

  <Route element={<ProtectedRoute />}>

    <Route path="/dashboard" element={<Dashboard />} />

    <Route path="/profile" element={<Profile />} />

  </Route>

</Routes>

EXPLANATION:

- If logged in, Outlet displays the child route.
- Otherwise, Navigate redirects to login.
- Multiple routes can share one protection component.

IMPORTANT:
This is frontend route protection only.
Always verify authentication and authorization on the backend.

22. LOADING DATA WITH ROUTER LOADERS

React Router also supports data loading.

A loader fetches data before rendering the route.

import {
  createBrowserRouter,
  RouterProvider,
  useLoaderData
} from "react-router";

async function userLoader({ params }) {

  const response = await fetch(
    `/api/users/${params.id}`
  );

  if (!response.ok) {
    throw new Response("User not found", {
      status: 404
    });
  }

  return response.json();

}

function User() {

  const user = useLoaderData();

  return <h1>{user.name}</h1>;

}

const router = createBrowserRouter([

  {
    path: "/users/:id",
    element: <User />,
    loader: userLoader
  }

]);

// Render using:

<RouterProvider router={router} />

EXPLANATION:

- loader fetches data for a route.
- params contains dynamic URL parameters.
- useLoaderData reads the returned data.
- RouterProvider provides the configured router.

IMPORTANT:

This is the Data Router approach.
It is different from the basic BrowserRouter + Routes setup.
Do not mix both approaches unnecessarily.

23. ERROR ELEMENT

We can display an error page when a route or loader encounters an error.

const router = createBrowserRouter([

  {
    path: "/",
    element: <Home />,
    errorElement: <ErrorPage />
  }

]);

EXPLANATION:

- errorElement displays route errors.
- Useful for handling loader errors and other route-level errors.
- A 404 page and an error page can be different.

24. ROUTER COMPONENTS AND HOOKS SUMMARY

COMPONENTS:

BrowserRouter:
- Enables browser-based routing.

Routes:
- Contains route definitions.

Route:
- Defines a route.

Link:
- Navigates without full page reload.

NavLink:
- Link with active-state information.

Outlet:
- Displays nested child routes.

Navigate:
- Redirects to another route.

RouterProvider:
- Provides a configured data router.

HOOKS:

useNavigate():
- Navigate programmatically.

useParams():
- Read dynamic URL parameters.

useLocation():
- Read current URL information.

useSearchParams():
- Read and update query parameters.

useMatch():
- Check whether the current URL matches a pattern.

useNavigation():
- Get navigation/loading state in Data Router.

useLoaderData():
- Read data returned by a route loader.

useRouteError():
- Read an error thrown by a route or loader.

useOutlet():
- Access the matched child element programmatically.

25. IMPORTANT DIFFERENCES

Link vs NavLink:

Link:
- Normal navigation.

NavLink:
- Navigation with active-state information.

Navigate vs useNavigate:

Navigate:
- Component-based redirect.

useNavigate:
- Hook-based programmatic navigation.

Nested Route vs Layout Route:

Nested Route:
- Parent-child route relationship.

Layout Route:
- Shares common UI between routes.
- Can be path-based or pathless.

Dynamic vs Optional Segment:

/users/:id
- id is required.

/users/:id?
- id is optional.

Dynamic vs Query Parameter:

/users/:id
- URL path parameter.

/users?page=2
- Query parameter.

Index Route vs Normal Route:

index:
- Default child route.
- Has no separate path.

Normal route:
- Has its own path.

BrowserRouter vs RouterProvider:

BrowserRouter:
- Commonly used with Routes and Route.

RouterProvider:
- Used with a configured router,especially Data Router features.

26. COMPLETE PRACTICAL PROJECT STRUCTURE

src/

  components/

    Header.jsx
    Footer.jsx

  layouts/

    MainLayout.jsx
    AdminLayout.jsx

  pages/

    Home.jsx
    About.jsx
    Contact.jsx
    Products.jsx
    ProductDetails.jsx
    Dashboard.jsx
    Profile.jsx
    Settings.jsx
    NotFound.jsx

  App.jsx
  main.jsx

main.jsx:

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
);


App.jsx:

import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
*/

function App() {

  return (

    <Routes>

 {/* MAIN WEBSITE LAYOUT */}

      <Route element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="contact" element={<Contact />} />

        <Route path="products" element={<Products />} />

        <Route
          path="products/:id"
          element={<ProductDetails />}
        />

      </Route>


      {/* ADMIN WEBSITE LAYOUT */}

      <Route path="/admin" element={<AdminLayout />}>

        <Route index element={<Dashboard />} />

        <Route path="profile" element={<Profile />} />

        <Route path="settings" element={<Settings />} />

      </Route>


      {/* 404 PAGE */}

      <Route path="*" element={<NotFound />} />

    </Routes>

)

}

export default App;


MainLayout.jsx;

import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";

function MainLayout() {

  return (

    <>

      <Header />

      <main>
        <Outlet />
      </main>

      <Footer />

    </>

  );

}

export default MainLayout;


AdminLayout.jsx;

import { Outlet } from "react-router";

function AdminLayout() {

  return (

    <>

      <h1>Admin Panel</h1>

      <nav>
        {/* Admin navigation links */}
      </nav>

      <Outlet />

    </>

  );

}

export default AdminLayout;

// 27. IMPORTANT THINGS TO REMEMBER

// 1. React Router handles navigation in React applications.

// 2. BrowserRouter enables routing.

// 3. Routes contains Route components.

// 4. Route defines URL and component.

// 5. Link navigates without reloading the page.

// 6. NavLink provides active-state styling.

// 7. Nested routes create parent-child relationships.

// 8. Outlet displays child route content.

// 9. Layout routes share Header, Footer and other UI.

// 10. Index routes display the default child page.

// 11. Dynamic segments use :parameter.

// 12. Optional segments use ?.

// 13. Wildcard routes use *.

// 14. useParams reads URL parameters.

// 15. useNavigate performs programmatic navigation.

// 16. useLocation reads current URL information.

// 17. useSearchParams handles query parameters.

// 18. Navigate redirects users.

// 19. Loaders fetch route data.

// 20. errorElement handles route errors.

// 21. Prefix() is available in the v7 framework route configuration API.

// 22. Protected routes control frontend access, but backend authorization is still necessary.
