/*
              LAZY LOADING IN REACT
1. WHAT IS LAZY LOADING?
- Lazy loading means loading something ONLY when needed.
- Instead of loading all components at once, React loads a component when it is actually required.

Example:
- Website has Home, About, Contact and Dashboard.
- User initially visits Home.
- Why load Dashboard code if the user hasn't opened it?
- Load Dashboard only when the user visits it.

2. WHY USE LAZY LOADING?

- Reduces initial JavaScript bundle size.
- Improves initial page loading speed.
- Reduces unnecessary downloads.
- Improves performance for large applications.
- Useful for dashboards, admin panels and large websites.

3. WHAT IS CODE SPLITTING?

- Code splitting divides your application JavaScript
  into smaller files called chunks.
- Instead of downloading one huge JS file, the browser downloads smaller files when required.
- React.lazy() helps achieve component-level code splitting.

4. WHAT IS REACT.LAZY()?

- lazy() is a React function.
- It loads a component dynamically.
- It uses JavaScript dynamic import().
- It returns a component that can be rendered later.

SYNTAX:

import { lazy } from "react";

const About = lazy(() => import("./About"));

Explanation:
- lazy() tells React to load the component when needed.
- import() dynamically downloads the component.
- "./About" is the component file path.

5. SIMPLE EXAMPLE

// App.jsx

import { lazy, Suspense } from "react";

// Normal import (loaded immediately)
import Home from "./Home";

// Lazy import (loaded when rendered)
const About = lazy(() => import("./About"));

function App() {
  return (
    <>
      <Home />

      <Suspense fallback={<h2>Loading...</h2>}>
        <About />
      </Suspense>
    </>
  );
}

export default App;


// About.jsx

function About() {
  return <h1>About Page</h1>;
}

export default About;

IMPORTANT:
- lazy() loads the component when React first renders it.
- Suspense displays fallback while the component loads.
- Without Suspense, lazy-loaded components will throw an error when rendered.

6. WHAT IS SUSPENSE?

- Suspense is a React component.
- It displays temporary fallback UI while a lazy-loaded component is loading.

SYNTAX:

<Suspense fallback={<p>Loading...</p>}>
  <About />
</Suspense>

Fallback examples:

fallback={<h2>Loading...</h2>}

fallback={<div>Please wait...</div>}

fallback={<Spinner />}

IMPORTANT:
- fallback is required.
- Suspense can wrap one or multiple lazy components.
- It automatically handles the loading state.
- It does NOT automatically handle errors.

7. LAZY LOADING WITH MULTIPLE COMPONENTS

import { lazy, Suspense } from "react";

const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));
const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <Suspense fallback={<h2>Loading page...</h2>}>
      <About />
      <Contact />
      <Dashboard />
    </Suspense>
  );
}

// Each component is dynamically imported.
// All three will be requested when rendered.
// Lazy loading does not mean only one component
// can be loaded at a time.

8. LAZY LOADING WITH CONDITIONAL RENDERING

import { lazy, Suspense, useState } from "react";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  const [show, setShow] = useState(false);

  return (
    <>
      <button onClick={() => setShow(!show)}>
        Toggle Dashboard
      </button>

      {show && (
        <Suspense fallback={<p>Loading...</p>}>
          <Dashboard />
        </Suspense>
      )}
    </>
  );
}

// Dashboard is loaded when show becomes true.
// Once downloaded, the browser generally caches the module for subsequent uses.

9. LAZY LOADING WITH REACT ROUTER

// App.jsx

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));

function App() {
  return (
    <Suspense fallback={<h2>Loading page...</h2>}>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

    </Suspense>
  );
}

// Only the matched route component is rendered.
// Its code is downloaded when required.
// This is commonly called route-based lazy loading.

10. LAZY LOADING WITH NAMED EXPORTS

// components.js

export function About() {
  return <h1>About</h1>;
}

// App.jsx

import { lazy, Suspense } from "react";

const About = lazy(() =>
  import("./components").then((module) => ({
    default: module.About
  }))
);

// IMPORTANT:
// React.lazy() expects the imported module to have a default export.
// For named exports, convert the named component into a default property as shown above.

11. ERROR HANDLING IN LAZY LOADING

- What if the component fails to download?
- Suspense handles loading, NOT download errors.
- Use Error Boundary to handle errors.

import { lazy, Suspense } from "react";
import ErrorBoundary from "./ErrorBoundary";

const Dashboard = lazy(() => import("./Dashboard"));

function App() {
  return (
    <ErrorBoundary fallback={<h2>Failed to load!</h2>}>

      <Suspense fallback={<h2>Loading...</h2>}>
        <Dashboard />
      </Suspense>

    </ErrorBoundary>
  );
}

// ErrorBoundary is a class component that implements getDerivedStateFromError().
// It catches rendering errors, including lazy import failures, and displays fallback UI.

12. LAZY LOADING IMAGES

// Native HTML lazy loading:

<img
  src="/images/product.jpg"
  alt="Product"
  loading="lazy"
/>

// Browser downloads the image when it approaches
// the visible viewport.

// Eager loading:

<img
  src="/images/banner.jpg"
  alt="Banner"
  loading="eager"
/>

// Use eager loading for important above-the-fold images.
// Avoid lazy loading the main LCP/hero image.

// React lazy() and image lazy loading are DIFFERENT:
// React.lazy() loads JavaScript components.
// loading="lazy" delays image downloading.

13. LAZY LOADING VS NORMAL IMPORT

// NORMAL IMPORT

import Dashboard from "./Dashboard";

// Dashboard code is included in the initial bundle
// unless your bundler performs other code splitting.

// LAZY IMPORT

const Dashboard = lazy(() => import("./Dashboard"));

// Dashboard becomes a separate chunk.
// Downloaded when React first renders it.

14. LAZY LOADING VS SUSPENSE

// lazy():
// Decides WHAT component should be loaded dynamically.

// Suspense:
// Decides WHAT to display while waiting for loading.

15. IMPORTANT DIFFERENCES

// Lazy loading:
- Loads components when needed.

// Code splitting:
- Divides JavaScript into smaller chunks.

// Suspense:
- Displays fallback UI while waiting.

// Dynamic import():
- JavaScript feature that loads modules asynchronously.

// Error Boundary:
- Handles errors during component rendering,
// including lazy loading failures.

16. BEST PRACTICES

- Use lazy loading for large pages and components.
- Use it for admin dashboards and rarely visited routes.
- Use Suspense with a meaningful fallback.
- Use Error Boundaries for failed imports.
- Avoid lazy loading tiny components unnecessarily.
- Don't lazy load everything.
- Keep important above-the-fold content fast.
- Use loading="lazy" for below-the-fold images.
- Consider preloading important routes when appropriate.
- Test lazy loading in production builds.

17. INTERVIEW QUESTIONS

Q1. What is lazy loading?
Ans: Loading components only when they are required.

Q2. Which function is used?
Ans: React.lazy().

Q3. What is Suspense?
Ans: It displays fallback UI while a lazy component loads.

Q4. Does lazy() work without Suspense?
Ans: No. A Suspense boundary is required.

Q5. Does Suspense handle errors?
Ans: No. Error Boundaries handle rendering errors.

Q6. What is dynamic import?
Ans: JavaScript import() that loads a module asynchronously.

Q7. Can we lazy load routes?
Ans: Yes. It is called route-based lazy loading.

Q8. Can we lazy load named exports?
Ans: Yes, by converting the named export into a default export using .then().

Q9. Does lazy loading improve performance?
Ans: It can improve initial loading by reducing the amount of JavaScript downloaded initially.

Q10. Should we lazy load every component?
Ans: No. It can introduce unnecessary network requests and loading delays.

              FINAL SUMMARY

lazy()       = Loads components dynamically.
import()     = Downloads JavaScript modules.
Suspense     = Shows loading fallback.
ErrorBoundary= Handles rendering errors.
Code Splitting = Divides code into smaller chunks.
React Router = Supports route-based lazy loading.
loading="lazy" = Delays image loading.

GOLDEN RULE:

Don't load everything at the beginning.
Load large or less frequently used components only when the user needs them.

*/
