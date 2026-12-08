// 1. WHAT IS REACT.JS?

// React is a JavaScript library used to build user interfaces (UI).
// UI means everything users see and interact with on a website.
// Example: buttons, forms, navbar, cards, login pages, etc.
// React helps us build websites using small reusable pieces called COMPONENTS.
// React was developed by Facebook (now Meta).

// 2. WHY DO WE USE REACT.JS?
// Imagine building an e-commerce website.

// Without React:
// - You manually create HTML.
// - You manually find HTML elements using JavaScript.
// - You manually update the DOM.
// - You manually manage changes in the UI.
// - Code becomes difficult to manage as the website grows.

// With React:
// - We divide the website into reusable components.
// - We manage changing data using state.
// - React updates the UI when necessary.
// - We write less manual DOM manipulation code.
// - We can maintain large applications more easily.

// Example:

// Navbar
// ProductList
// ProductCard
// Cart
// Footer

// Each can be a separate React component.

// 3. WHAT IS SPA (SINGLE PAGE APPLICATION)?

// SPA = Single Page Application.

// In a traditional website:
// - Clicking a link can request an entirely new HTML page.
// - Browser loads the new page from the server.

// In an SPA:
// - Initially, the browser loads one main HTML page.
// - JavaScript handles navigation and UI changes.
// - React updates the required parts of the screen.
// - Usually, the entire page does not reload.

// Example:

// Home page -> About page -> Contact page

// React can change the displayed content without requesting a completely new HTML document.

// IMPORTANT:
// SPA does not mean the website has only one screen. It can have hundreds of routes and pages.

// React Router is commonly used for navigation in React SPAs.

// 4. LIBRARY VS FRAMEWORK

// LIBRARY:

// - A library provides specific functionality.
// - We decide when and where to use it.
// - We have more flexibility.

// Example:
// React is primarily a UI library.

// FRAMEWORK:

// - A framework provides a more complete structure.
// - It usually defines how an application should be organised.
// - It provides more built-in features and conventions.

// Examples:
// Angular = Framework
// Next.js = React framework
// Vue = Commonly described as a progressive framework.

// EASY DIFFERENCE:

// Library = We call the library when we need it.
// Framework = The framework often controls the application flow.

// React itself mainly handles the UI.
// Routing, API calls and other features can be added separately.

// 5. WHAT IS VITE?

// Vite is a frontend development/build tool.

// It helps us:
// - Create a React project.
// - Start a development server.
// - Process JSX.
// - Handle imports.
// - Build optimised production files.
// - Provide fast development experience.

// Earlier, Create React App (CRA) was commonly used.
// Today, Vite is a popular choice for creating React projects.

// Create a React project using Vite:

// npm create vite@latest my-react-app -- --template react

// Go inside the project:

// cd my-react-app

// Install dependencies:

// npm install

// Start development server:

// npm run dev

// Open the localhost URL shown in the terminal.

// IMPORTANT:

// Vite is NOT React.
// React builds the UI.
// Vite helps develop and build the application.

// 6. WHAT IS NPM?

// NPM = Node Package Manager.

// It comes with Node.js.

// It helps us:
// - Install packages.
// - Manage dependencies.
// - Run project scripts.
// - Manage package versions.

// Example:

// npm install axios.This installs Axios into our project.

// npm install react-router-dom.This installs React Router.

// npm install.Installs all dependencies listed in package.json.

// 7. NPM VS NPX

// NPM:

// Used mainly to install and manage packages.

// Example:

// npm install axios

// NPX:

// Used to execute a package without manually installing it globally first.

// Example:

// npx create-vite my-app

// Modern Vite project creation commonly uses:

// npm create vite@latest

// EASY DIFFERENCE:

// npm = Install/manage packages.
// npx = Execute packages.

// 8. WHAT ARE YARN AND BUN?

// NPM, YARN and BUN help manage JavaScript packages.

// YARN:

// - Alternative package manager to npm.
// - Installs packages.
// - Manages dependencies.
// - Uses yarn.lock.

// BUN:

// - JavaScript runtime and toolkit.
// - Can run JavaScript.
// - Can install packages.
// - Can execute scripts.
// - Can bundle code.

// NPM:
// Package manager.

// YARN:
// Package manager.

// BUN:
// Runtime + package manager + other development tools.

// IMPORTANT:
// Choose one package manager for a project.
// Avoid unnecessarily mixing npm, yarn and bun lockfiles.

// 9. CREATE A REACT PROJECT

// Step 1: Install Node.js.
// Step 2: Open VS Code.
// Step 3: Open the terminal.
// Step 4: Execute:

// npm create vite@latest my-project -- --template react

// Step 5:

// cd my-project

// Step 6:

// npm install

// Step 7:

// npm run dev

// Your React application is now running.

// 10. REACT PROJECT FOLDER STRUCTURE

// my-project/
// |
// |-- node_modules/
// |
// |-- public/
// |
// |-- src/
// |    |
// |    |-- assets/
// |    |
// |    |-- components/
// |    |
// |    |-- App.jsx
// |    |
// |    |-- App.css
// |    |
// |    |-- index.css
// |    |
// |    |-- main.jsx
// |
// |-- index.html
// |
// |-- package.json
// |
// |-- package-lock.json
// |
// |-- eslint.config.js
// |
// |-- vite.config.js
// |
// |-- .gitignore

// 11. WHAT IS EACH FILE USED FOR?

// index.html:
// - Main HTML file.
// - Contains the root div.
// - Browser initially loads this file.

// main.jsx:
// - Entry point of our React application.
// - Connects React with the HTML page.
// - Renders the main App component.

// App.jsx:
// - Main/root React component.
// - We generally start writing our application UI here.

// App.css:
// - CSS styling for App or related components.

// index.css:
// - Global CSS.
// - Styling applicable across the application.

// components/:
// - Folder where we create reusable components.

// assets/:
// - Stores images, icons and other assets.

// public/:
// - Stores static files accessible directly.

// node_modules/:
// - Contains installed packages.
// - Do not manually modify this folder.

// package.json:
// - Contains project information.
// - Contains dependencies.
// - Contains scripts.

// package-lock.json:
// - Records the exact dependency tree installed by npm.

// eslint.config.js:
// - Contains ESLint configuration.

// vite.config.js:
// - Contains Vite configuration.

// .gitignore:
// - Tells Git which files/folders should not be tracked.

// 12. WHICH FILE EXECUTES FIRST?

// Understand the application flow:

// STEP 1:
// Browser loads index.html.

// STEP 2:
// index.html contains:

// <div id="root"></div>

// STEP 3:
// index.html loads main.jsx through a script.

// STEP 4:
// main.jsx imports React and ReactDOM.

// STEP 5:
// main.jsx renders the App component inside root.

// STEP 6:
// App.jsx returns JSX.

// STEP 7:
// React displays the UI in the browser.

// FLOW:

// index.html
//      |
//      v
// main.jsx
//      |
//      v
// App.jsx
//      |
//      v
// Other components
//      |
//      v
// Browser UI

// 13. REACT VS REACTDOM

// REACT:
// Provides the functionality to create React elements and components.

// REACTDOM:
// Connects React with the browser DOM.

// In simple words:
// React = Describes what UI we want.
// ReactDOM = Displays that UI in the browser.

// Example:
// import React from "react";
// import ReactDOM from "react-dom/client";

// 14. UNDERSTANDING main.jsx

// Example main.jsx:
// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// EXPLANATION:

// import React:
// Imports React functionality.

// import ReactDOM:
// Imports ReactDOM functionality.

// import App:
// Imports our main App component.

// import "./index.css":
// Loads global CSS.

// document.getElementById("root"):
// Finds the root div inside index.html.

// ReactDOM.createRoot():
// Creates a React root connected to that HTML element.

// .render():
// Displays React elements inside the root.

// <App />:
// Displays our App component.

// <React.StrictMode>:
// Helps identify potential problems during development.

// IMPORTANT:
// StrictMode can cause certain functions and effects to run more than once in development.
// This does not mean production behaves the same way.

// 15. WHAT IS A COMPONENT?

// A component is a reusable piece of UI.

// Example:
// Navbar component
// Footer component
// Login component
// Product component

// Think of components like LEGO blocks.

// We create small blocks and combine them to build a complete website.

// A React component is usually a JavaScript function that returns JSX.

// Example:

// function Welcome() {
//   return <h1>Hello World</h1>;
// }

// This is a React component.

// IMPORTANT RULES:
// 1. Component names must start with an uppercase letter.
// 2. Components return JSX or another valid React renderable value.
// 3. Components should be reusable.
// 4. Components should normally be written as pure functions.
// 5. Never call a component like a normal function
//    when you intend to render it.

// Correct:

// <Welcome />

// Not recommended:

// Welcome()

// 16. COMPONENT VS NORMAL FUNCTION

// NORMAL FUNCTION:

// function add(a, b) {
//   return a + b;
// }

// Calling:
// add(10, 20);
// Result: 30

// REACT COMPONENT:
// function Welcome() {
//   return <h1>Welcome</h1>;
// }

// Rendering:
// <Welcome />
// Result: Displays Welcome on the screen.

// DIFFERENCE:
// Normal function:
// Performs a task and returns a value.

// React component:
// Describes a part of the UI and returns JSX or another valid renderable value.

// IMPORTANT:
// Technically, a React component is also a JavaScript function.
// The difference is how React uses it.

// 17. HOW TO CREATE A NEW COMPONENT FILE?

// Inside src, create a folder:

// components/

// Inside components, create:

// Header.jsx

// Write:
// function Header() {
//   return <h1>My Website</h1>;
// }

// export default Header;

// Now open App.jsx and import it:

// import Header from "./components/Header";

// function App() {
//   return (
//     <div>
//       <Header />
//     </div>
//   );
// }

// export default App;

// IMPORTANT:
// One component can be used in multiple places.

// Example:
// <Header />
// <Header />
// <Header />

// React renders the component wherever it is used.

// 18. WHY JSX?

// JSX = JavaScript XML.

// JSX allows us to write HTML-like syntax inside JavaScript.

// Without JSX:

// React.createElement(
//   "h1",
//   null,
//   "Hello World"
// );

// With JSX:

// <h1>Hello World</h1>

// JSX is easier to read and write.

// IMPORTANT:

// JSX is NOT HTML.It looks like HTML but follows JSX rules.

// Vite uses tools to transform JSX into JavaScript that React can understand.

// 19. WHY DO WE WRITE CODE INSIDE A DIV?

// Example:

// function App() {
//   return (
//     <div>
//       <h1>Hello</h1>
//       <p>Welcome</p>
//     </div>
//   );
// }

// WHY?

// A React component must return one enclosing JSX element.
// Here, div is the parent element.

// WRONG:

// return (
//   <h1>Hello</h1>
//   <p>Welcome</p>
// );

// Because there are two adjacent JSX elements.

// SOLUTION 1: Use div.

// return (
//   <div>
//     <h1>Hello</h1>
//     <p>Welcome</p>
//   </div>
// );

// SOLUTION 2: Use Fragment.

// return (
//   <>
//     <h1>Hello</h1>
//     <p>Welcome</p>
//   </>
// );

// Fragment allows multiple elements without adding an unnecessary HTML element.

// IMPORTANT:
// You don't always need a div.You need one enclosing JSX element.

// 20. IMPORT AND EXPORT

// Import and export allow us to share code between different JavaScript files.

// EXPORT = Send something from a file.
// IMPORT = Receive something in another file.


// DEFAULT EXPORT

// Header.jsx:

// function Header() {
//   return <h1>Header</h1>;
// }

// export default Header;

// App.jsx:

// import Header from "./Header";

// IMPORTANT:

// - One default export per module.
// - Import does not require curly braces.
// - You can choose the local import name.

// Example:

// import MyHeader from "./Header";

// This works because Header is the default export.

// ----------------------
// NAMED EXPORT
// ----------------------

// Header.jsx:

// export function Header() {
//   return <h1>Header</h1>;
// }

// export function Footer() {
//   return <h1>Footer</h1>;
// }

// App.jsx:

// import { Header, Footer } from "./Header";

// IMPORTANT:

// - Named exports use curly braces when importing.
// - Imported names must match exported names.
// - You can have multiple named exports.

// You can rename a named import:

// import { Header as MyHeader } from "./Header";

// DIFFERENCE:

// Default export:
// import Header from "./Header";

// Named export:
// import { Header } from "./Header";

// 21. WHY DO WE USE {} IN REACT?

// Curly braces have different meanings in React.
// Let's understand them separately.


// USE 1: IMPORTING NAMED EXPORTS
// import { Header } from "./Header";
// Here, braces identify a named import.

// USE 2: JAVASCRIPT INSIDE JSX
// function App() {
//   const name = "Altaf";
//   return <h1>Hello {name}</h1>;
// }

// Output:
// Hello Altaf

// WHY?
// JSX allows us to insert JavaScript expressions inside curly braces.

// USE 3: JAVASCRIPT EXPRESSIONS
// const age = 30;
// return <h1>{age}</h1>;

// Output: 30

// USE 4: CALCULATIONS
// return <h1>{10 + 20}</h1>;

// Output: 30


// USE 5: FUNCTION CALLS
// function greet() {
//   return "Hello";
// }
// return <h1>{greet()}</h1>;

// Output: Hello


// USE 6: CONDITIONAL EXPRESSIONS
// const isLoggedIn = true;
// return <h1>{isLoggedIn ? "Welcome" : "Login"}</h1>;

// Output: Welcome


// USE 7: OBJECT STYLE
// const styles = {
//   color: "red",
//   backgroundColor: "black"
// };
// return <h1 style={styles}>Hello</h1>;

// IMPORTANT:
// JavaScript expressions can be used inside JSX braces.

// You cannot directly write statements such as if, for or const inside JSX braces.

// Use expressions like:
// - Ternary operator
// - Array.map()
// - Function calls
// - Calculations
// - Variables

// 22. ACCESSING VARIABLES INSIDE JSX

// Example:

// function App() {
//   const username = "Altaf";
//   const age = 30;
//   const city = "Mumbai";

//   return (
//     <div>
//       <h1>{username}</h1>
//       <h2>{age}</h2>
//       <p>{city}</p>
//     </div>
//   );

// }

// IMPORTANT:
// Variables declared inside the component can be accessed inside its JSX.

// Without {}:
// <h1>username</h1>

// Output: username

// With {}:
// <h1>{username}</h1>

// Output: Altaf
// Because curly braces tell JSX to evaluate JavaScript.

// 23. JSX RULES

// 1. Return one enclosing element.
// 2. Use className instead of class.

// Example:
// <div className="container"></div>

// WHY?
// class is a JavaScript reserved word.

// 3. Use camelCase for most JSX event attributes.
// Example:

// onClick
// onChange
// onMouseEnter

// 4. Close all tags.
// Correct:
// <img src="image.jpg" />
// <input type="text" />

// 5. Use {} to insert JavaScript expressions.

// 6. Use JavaScript expressions rather than statements directly inside JSX.

// 7. Use htmlFor instead of for in label elements.

// Example:
// <label htmlFor="email">Email</label>

// 24. WHAT IS DOM?

// DOM = Document Object Model.

// Browser converts HTML into a tree-like structure.

// Example HTML:

// <body>
//   <h1>Hello</h1>
//   <p>Welcome</p>
// </body>

// Browser creates a DOM tree.
// JavaScript can access and modify this DOM.

// Example:
// document.querySelector("h1").innerText = "Hello React";

// This manually changes the DOM.

// React provides a declarative way to describe UI.
// Instead of manually changing DOM elements, we describe what the UI should look like.
// React then manages the necessary DOM updates.

// IMPORTANT:
// React does NOT eliminate the DOM.React works with the browser DOM through ReactDOM.
// React also does not simply recreate the entire DOM whenever something changes.

// 25. WHAT IS REACT RECONCILIATION?

// Imagine:

// Initially:

// <h1>Hello</h1>
// <p>Welcome</p>

// Later, only the heading changes:

// <h1>Hi</h1>
// <p>Welcome</p>

// React compares the previous rendered result with the new rendered result.

// It determines which updates are necessary.
// This process is called reconciliation.
// React updates the relevant DOM nodes.

// IMPORTANT:

// React uses a rendering and reconciliation process.It does not guarantee that every update changes only one DOM node.

// 26. REACT EVENT HANDLING

// Events are actions performed by users.

// Examples:

// - Click
// - Typing
// - Mouse movement
// - Form submission
// - Key press

// In normal JavaScript:
// const button = document.querySelector("button");

// button.addEventListener("click", function() {
//   alert("Button clicked");
// });

// In React:
// function App() {
//   function handleClick() {
//     alert("Button clicked");
//   }
//   return (
//     <button onClick={handleClick}>
//       Click Me
//     </button>
//   );
// }

// IMPORTANT DIFFERENCE:

// JavaScript:
// addEventListener("click", function() {})

// React:
// onClick={handleClick}

// React uses event props such as onClick.React event names use camelCase.

// 27. WHY onClick AND NOT onclick?

// Normal HTML:
// <button onclick="myFunction()">Click</button>

// React JSX:
// <button onClick={myFunction}>Click</button>

// React uses camelCase event names.
// onClick = React event handler.

// 28. WHY DO WE WRITE onClick={handleClick}?

// Example:
// function handleClick() {
//   alert("Hello");
// }
// <button onClick={handleClick}>Click</button>

// IMPORTANT:
// handleClick = Function reference.

// We are giving React the function to execute when the click happens.
// React calls it when the user clicks.

// 29. DIFFERENCE BETWEEN handleClick AND handleClick()

// CORRECT:
// <button onClick={handleClick}>Click</button>

// We pass the function reference.
// React executes it after the click.

// WRONG:

// <button onClick={handleClick()}>Click</button>

// Here, the function executes immediately while React is rendering the component.
// Its return value is passed to onClick.
// This is generally not what we want.

// REMEMBER:
// handleClick = Give the function.
// handleClick() = Execute the function.


// 30. WHY USE ARROW FUNCTIONS IN onClick?

// Sometimes we want to pass arguments to a function.

// Example:
// function greet(name) {
//   alert("Hello " + name);
// }

// We cannot simply write:
// <button onClick={greet("Altaf")}>Click</button>

// Because this executes immediately.

// SOLUTION:
// <button onClick={() => greet("Altaf")}>
//   Click
// </button>

// WHY?
// () => greet("Altaf")

// This creates a new function.React receives that function.
// When the user clicks, the arrow function executes greet("Altaf").

// 31. NORMAL FUNCTION VS ARROW FUNCTION

// NORMAL FUNCTION:
// function greet() {
//   alert("Hello");
// }

// ARROW FUNCTION:
// const greet = () => {
//   alert("Hello");
// };

// Both can be used as React event handlers.
// Example:
// <button onClick={greet}>Click</button>

// IMPORTANT:

// Arrow functions do not have their own `this`.
// Normal functions have their own `this` depending on how they are called.

// React function components are commonly written using normal or arrow functions.

// 32. EVENT OBJECT IN REACT

// React automatically passes an event object to the event handler when the event occurs.

// Example:
// function handleClick(event) {
//   console.log(event);
// }

// return <button onClick={handleClick}>Click</button>;

// The event object provides information about the event.

// Example:
// function handleClick(event) {
//   console.log(event.target);
// }

// event.target = Actual element that triggered the event.

// Example:
// function handleClick(event) {
//   console.log(event.type);
// }

// Output: click

// Example:
// function handleClick(event) {
//   console.log(event.currentTarget);
// }

// event.currentTarget = Element whose event handler is currently executing.

// IMPORTANT:
// React uses a cross-browser event system.
// Modern React events are no longer pooled.

// 33. PASSING ARGUMENTS AND EVENT OBJECT TOGETHER

// Example:
// function handleClick(name, event) {
//   console.log(name);
//   console.log(event.target);
// }

// return (
//   <button onClick={(event) => handleClick("Altaf", event)}>
//     Click
//   </button>
// );

// WHY?

// React automatically passes the event object to the function it invokes.
// But when we create our own arrow function,we decide what arguments to pass.

// 34. WHAT IS PREVENTDEFAULT?

// Normally, submitting an HTML form can reload or navigate the page.

// In React, we often want to handle form submission using JavaScript.

// Example:
// function handleSubmit(event) {
//   event.preventDefault();
//   console.log("Form submitted");
// }

// return (
//   <form onSubmit={handleSubmit}>
//     <button type="submit">Submit</button>
//   </form>
// );
// preventDefault() stops the browser's default action.

// IMPORTANT:
// It does not stop event propagation.

// 35. WHAT ARE DEPENDENCIES?

// Dependencies are packages required by our application.

// Example:
// React
// ReactDOM
// Axios
// React Router

// These packages are needed for application functionality.
// Install:
// npm install axios
// Axios gets added to dependencies in package.json.

// 36. DEPENDENCIES VS DEVDEPENDENCIES

// dependencies:
// Packages needed by the application at runtime.

// Examples:
// react
// react-dom
// axios
// react-router-dom

// Install:
// npm install axios
// devDependencies:

// Packages mainly required during development or the build process.

// Examples:
// vite
// eslint
// @vitejs/plugin-react

// Install:
// npm install -D eslint
// -D means --save-dev.

// EASY DIFFERENCE:
// dependencies = Application packages.

// devDependencies = Development/build tools.

// IMPORTANT:
// Some development tools are also used in CI/build systems.Their classification depends on how the project uses them.

// 37. package.json VS package-lock.json

// package.json:
// - Project information.
// - Project name.
// - Version.
// - Scripts.
// - Dependencies.
// - Development dependencies.

// Example:
// {
//   "scripts": {
//     "dev": "vite",
//     "build": "vite build",
//     "lint": "eslint .",
//     "preview": "vite preview"
//   },
//   "dependencies": {
//     "react": "^19.0.0"
//   }
// }

// package-lock.json:
// - Created and maintained by npm.
// - Records the exact installed dependency tree.
// - Records resolved package versions.
// - Helps reproduce consistent installations.

// EASY DIFFERENCE:

// package.json = What packages and version ranges the project requests.

// package-lock.json = Exact dependency resolution generated by npm.

// IMPORTANT:
// Do not manually edit package-lock.json.
// Commit both files to Git.

// 38. WHAT IS ESLINT?

// ESLint is a JavaScript/JSX code analysis tool.

// It helps identify:
// - Potential coding mistakes.
// - Unused variables.
// - Incorrect patterns.
// - Code quality problems.
// - Rule violations.

// Example:
// const name = "Altaf";

// If name is never used, ESLint may report an unused variable.
// ESLint does not automatically fix every problem.

// 39. WHAT IS LINT?

// Lint means checking code for potential problems and coding-rule violations.

// In package.json:
// "scripts": {
//   "lint": "eslint ."
// }

// Run:
// npm run lint
// ESLint checks the project according to its configuration.

// 40. WHAT IS BUILD?

// During development:
// npm run dev
// Vite starts the development server.

// Before deployment:
// npm run build

// Vite creates an optimised production version.
// Usually, generated files are placed inside:

// dist/
// These files are deployed to hosting.

// 41. WHAT IS PREVIEW?

// npm run preview

// Runs a local server to preview the production build.

// First:
// npm run build

// Then:
// npm run preview

// This helps us check the production version locally.

// 42. COMMON VITE COMMANDS

// Create project:
// npm create vite@latest my-app -- --template react

// Enter folder:
// cd my-app

// Install packages:
// npm install

// Start development:
// npm run dev

// Check code:
// npm run lint

// Create production build:
// npm run build

// Preview production build:
// npm run preview

// 43. COMPLETE BASIC REACT APPLICATION

// FILE: src/main.jsx

// import React from "react";
// import ReactDOM from "react-dom/client";
// import App from "./App.jsx";
// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// FILE: src/App.jsx

// import Header from "./components/Header.jsx";

// function App() {

//   const username = "Altaf";

//   function handleClick() {
//     alert("Button clicked");
//   }

//   return (
//     <div>
//       <Header />

//       <h1>Hello {username}</h1>

//       <button onClick={handleClick}>
//         Click Me
//       </button>

//     </div>
//   );

// }

// export default App;


// FILE: src/components/Header.jsx

// function Header() {

//   return (
//     <header>
//       <h1>My React Website</h1>
//     </header>
//   );

// }

// export default Header;


// 44. MOST IMPORTANT THINGS TO REMEMBER

// 1. React is a JavaScript library for building UI.

// 2. React applications are built using components.

// 3. Components are usually JavaScript functions.

// 4. Components return JSX.

// 5. JSX allows HTML-like syntax inside JavaScript.

// 6. {} allows JavaScript expressions inside JSX.

// 7. Components must start with uppercase letters.

// 8. Use className instead of class.

// 9. Use onClick instead of onclick.

// 10. onClick={handleClick} passes a function reference.

// 11. onClick={handleClick()} executes the function immediately.

// 12. Arrow functions help pass arguments to event handlers.

// 13. ReactDOM connects React with the browser DOM.

// 14. main.jsx is the entry point of our React application.

// 15. App.jsx is generally our main/root component.

// 16. Vite is a development and build tool, not React.

// 17. npm manages packages.

// 18. npx executes packages.

// 19. package.json stores project configuration.

// 20. package-lock.json locks the npm dependency tree.

// 21. dependencies are application packages.

// 22. devDependencies are development/build packages.

// 23. ESLint checks code quality and potential problems.

// 24. npm run dev starts development.

// 25. npm run build creates production files.
