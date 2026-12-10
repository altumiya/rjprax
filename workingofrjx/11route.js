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
