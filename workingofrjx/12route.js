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
