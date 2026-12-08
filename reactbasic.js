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
