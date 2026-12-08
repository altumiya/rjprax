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
