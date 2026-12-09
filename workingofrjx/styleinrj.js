// 1. WHAT IS STYLING IN REACT?
// Styling means changing how our UI looks.
// React JSX allows JavaScript expressions inside HTML-like markup. 
// Inline styling uses JavaScript objects so that styles can be dynamically controlled using state, props and conditions.

// Examples:
// - Text colour
// - Background colour
// - Font size
// - Width and height
// - Margin and padding
// - Borders
// - Flexbox and Grid
// - Hover effects
// - Responsive design
// - Animations

// React supports different ways to style components.

// 1. Normal CSS files.
// 2. Inline CSS.
// 3. CSS Modules.
// 4. Conditional styling.
// 5. Dynamic styling.
// 6. Styled Components.
// 7. Tailwind CSS.
// 8. CSS frameworks like Bootstrap.

// 2. NORMAL CSS STYLING

// This is the simplest and most commonly used method.

// Create two files:

// App.jsx
// App.css

// App.jsx:

import React from "react";
import "./App.css";

function App() {

    return (
        <div className="container">
            <h1 className="heading">Hello React</h1>
            <p className="description">Learning React Styling</p>
            <button className="btn">Click Me</button>
        </div>
    );
}

export default App;

// App.css:

// .container {
//     background-color: lightgray;
//     padding: 20px;
// }

// .heading {
//     color: green;
//     font-size: 30px;
// }

// .description {
//     color: gray;
// }

// .btn {
//     background-color: blue;
//     color: white;
//     padding: 10px 20px;
//     border: none;
//     cursor: pointer;
// }


// IMPORTANT:

// In normal HTML, we use class.

// <div class="container">

// In React JSX, we use className.

// <div className="container">

// WHY?

// class is a reserved JavaScript word. React uses className for CSS classes.

// 3. INLINE CSS IN REACT
// Inline CSS means writing CSS directly inside JSX.

// Example:

function InlineExample() {

    return (
        <h1 style={{ color: "red", fontSize: "30px" }}>
            Hello React
        </h1>
    );
}

// WHY DOUBLE CURLY BRACES?

// First {} = We are writing JavaScript inside JSX.

// Second {} = We are creating a JavaScript object.

// Example:

// style={{ color: "red" }}

// Same as:

// const myStyle = {
//     color: "red"
// };

// <h1 style={myStyle}>Hello</h1>

// IMPORTANT INLINE CSS RULES:

// Normal CSS:
// font-size
// background-color
// margin-top

// React inline CSS:
// fontSize
// backgroundColor
// marginTop

// CSS properties use camelCase.

// WRONG:
// style={{ background-color: "red" }}

// CORRECT:
// style={{ backgroundColor: "red" }}

// CSS values generally need strings:

// style={{ color: "red" }}
// style={{ fontSize: "20px" }}

// Some numeric values automatically get px:

// style={{ fontSize: 20 }}
// Equivalent to 20px.

// Unitless properties include: opacity, zIndex, fontWeight, lineHeight.

// 4. USING A SEPARATE STYLE OBJECT
// Instead of writing styles directly inside JSX, create a JavaScript object.

// Example:

const headingStyle = {
    color: "blue",
    fontSize: "30px",
    backgroundColor: "lightyellow",
    padding: "10px"
};

// Use it:

// <h1 style={headingStyle}>Hello</h1>

// BENEFIT:

// - Cleaner JSX.
// - Reuse the same style.
// - Easier to manage dynamic styles.

// 5. DYNAMIC STYLING USING STATE

// Sometimes we want styling to change when the user performs an action.

// Example: Change background colour.

import { useState } from "react";

function DynamicStyle() {

    const [color, setColor] = useState("red");

    return (
        <div>
            <h1 style={{ color: color }}>
                Dynamic Colour
            </h1>

            <button onClick={() => setColor("blue")}>
                Change Colour
            </button>
        </div>
    );
}

// FLOW:

// Initially color = red.
// User clicks button.
// setColor("blue") changes state.
// React renders again.
// Heading becomes blue.

// 6. CONDITIONAL STYLING
// Conditional styling means applying styles depending on a condition.

// Example:

function ConditionalStyle() {

    const [isActive, setIsActive] = useState(false);

    return (
        <div>
            <h1 style={{
                color: isActive ? "green" : "red"
            }}>
                Status
            </h1>

            <button onClick={() => setIsActive(!isActive)}>
                Change Status
            </button>
        </div>
    );
}

// If isActive is true -> green.
// If isActive is false -> red.

// We can also use conditional className.

// <h1 className={isActive ? "active" : "inactive"}>
//     Status
// </h1>

// CSS:

// .active {
//     color: green;
// }

// .inactive {
//     color: red;
// }

// 7. MULTIPLE CLASSES IN REACT
// Sometimes one element needs multiple CSS classes.

// Example:

// <h1 className="heading primary large">
//     Hello
// </h1>

// CSS:

// .heading { font-weight: bold; }
// .primary { color: blue; }
// .large { font-size: 30px; }

// All three styles apply.

// DYNAMIC MULTIPLE CLASSES:

// <div className={`box ${isActive ? "active" : "inactive"}`}>
//     Content
// </div>

// Template literals use backticks.

// Another method:

// <div className={isActive ? "box active" : "box"}>
//     Content
// </div>

// Using a class utility library like clsx can make complex conditions easier.

// 8. CSS MODULES
// CSS Modules help avoid class name conflicts.

// Suppose multiple components use the same class name.

// Normal CSS:

// .heading { color: red; }

// Another component:

// .heading { color: blue; }

// These styles may conflict.

// CSS Modules solve this by creating locally scoped classes.

// FILE STRUCTURE:

// App.jsx
// App.module.css

// App.module.css:

// .heading {
//     color: red;
//     font-size: 30px;
// }

// App.jsx:

// import styles from "./App.module.css";

// function App() {

//     return (
//         <h1 className={styles.heading}>
//             Hello React
//         </h1>
//     );
// }

// export default App;

// IMPORTANT:

// Normal CSS:
// className="heading"

// CSS Modules:
// className={styles.heading}

// BENEFITS:

// - Avoids class name conflicts.
// - Styles stay local to the component.
// - Good for large React applications.

// 9. STYLING REUSABLE COMPONENTS
// We can create reusable components and give them different styles using props.

// Example:

function CustomButton({ text, color }) {

    return (
        <button style={{
            backgroundColor: color,
            color: "white",
            padding: "10px 20px",
            border: "none"
        }}>
            {text}
        </button>
    );
}

// Usage:

// <CustomButton text="Login" color="blue" />
// <CustomButton text="Register" color="green" />
// <CustomButton text="Delete" color="red" />

// Same component.
// Different styles.
// This makes components reusable.

// 10. STYLING WITH PROPS AND CSS CLASSES
// Instead of inline styles, pass a class name.

// function Button({ text, className }) {

//     return (
//         <button className={className}>
//             {text}
//         </button>
//     );
// }

// Usage:

// <Button text="Login" className="login-btn" />
// <Button text="Delete" className="delete-btn" />

// CSS:

// .login-btn {
//     background-color: blue;
// }

// .delete-btn {
//     background-color: red;
// }

// 11. HOVER EFFECTS
// Hover means the mouse pointer is placed over an element.

// In normal CSS:

// .btn {
//     background-color: blue;
//     color: white;
// }

// .btn:hover {
//     background-color: red;
// }

// JSX:

// <button className="btn">Hover Me</button>

// IMPORTANT:

// CSS pseudo-classes like:
// :hover
// :focus
// :active
// :disabled

// Cannot be directly written as normal inline styles.

// Use CSS or another styling solution.

// 12. FLEXBOX STYLING
// Flexbox helps arrange elements in a row or column.

// Example CSS:

// .container {
//     display: flex;
//     justify-content: center;
//     align-items: center;
//     gap: 20px;
// }

// JSX:

// <div className="container">
//     <div>Box 1</div>
//     <div>Box 2</div>
//     <div>Box 3</div>
// </div>

// IMPORTANT FLEXBOX PROPERTIES:

// display: flex
// Activates flexbox.

// flex-direction: row
// Places items horizontally.

// flex-direction: column
// Places items vertically.

// justify-content: center
// Aligns items along the main axis.

// align-items: center
// Aligns items along the cross axis.

// gap: 20px
// Adds space between items.

// flex-wrap: wrap
// Allows items to move to another line

// 13. CSS GRID

// Grid helps create rows and columns.

// CSS:

// .container {
//     display: grid;
//     grid-template-columns: repeat(3, 1fr);
//     gap: 20px;
// }

// JSX:

// <div className="container">
//     <div>Box 1</div>
//     <div>Box 2</div>
//     <div>Box 3</div>
// </div>

// IMPORTANT:

// grid-template-columns: Controls the number and size of columns.

// repeat(3, 1fr): Creates 3 equal columns.

// gap:Space between grid items.

// 14. RESPONSIVE STYLING

// Responsive means the website adjusts to different screen sizes.

// Examples:
// - Mobile.
// - Tablet.
// - Laptop.
// - Desktop.

// CSS media query:

// .container {
//     width: 80%;
//     margin: auto;
// }

// @media (max-width: 768px) {

//     .container {
//         width: 100%;
//     }

// }

// Meaning:

// Normal screen -> container width 80%.
// Screen below 768px -> width 100%.

// JSX does not require any special syntax for responsive CSS.

// 15. TAILWIND CSS

// Tailwind is a utility-first CSS framework.

// Instead of writing separate CSS classes, we use ready-made utility classes directly in JSX.

// Example:

// <h1 className="text-3xl font-bold text-red-500">
//     Hello React
// </h1>

// Meaning:

// text-3xl -> Large text.
// font-bold -> Bold text.
// text-red-500 -> Red text.

// BUTTON EXAMPLE:

// <button className="bg-blue-500 text-white px-4 py-2 rounded">
//     Login
// </button>

// Meaning:

// bg-blue-500 -> Blue background.
// text-white -> White text.
// px-4 -> Horizontal padding.
// py-2 -> Vertical padding.
// rounded -> Rounded corners.

// HOVER:

// <button className="bg-blue-500 hover:bg-red-500">
//     Click
// </button>

// RESPONSIVE:

// <div className="text-sm md:text-xl lg:text-3xl">
//     Responsive Text
// </div>

// Meaning:

// text-sm -> Default small text.
// md:text-xl -> Medium screen and above.
// lg:text-3xl -> Large screen and above.

// CONDITIONAL TAILWIND:

// <div className={isActive ? "bg-green-500" : "bg-red-500"}>
//     Status
// </div>

// BENEFITS:

// - Fast styling.
// - No need to create many CSS files.
// - Responsive utilities.
// - Consistent design.
// - Easy hover and focus styling.

// IMPORTANT:
// Tailwind must be installed and configured in your React project.

// 16. BOOTSTRAP IN REACT

// Bootstrap is a CSS framework with ready-made components and utility classes.

// Example:

// <button className="btn btn-primary">
//     Login
// </button>

// Other examples:

// btn-danger -> Red button.
// btn-success -> Green button.
// container -> Container.
// row -> Row.
// col -> Column.
// mt-3 -> Margin top.
// p-3 -> Padding.

// Bootstrap can be used in React through its CSS.

// React-Bootstrap also provides React components built around Bootstrap styling.

// 17. STYLED COMPONENTS

// Styled Components is a CSS-in-JS library.

// It allows us to write CSS inside JavaScript.

// Example:

// import styled from "styled-components";

// const Heading = styled.h1`
//     color: red;
//     font-size: 30px;
// `;

// function App() {

//     return <Heading>Hello React</Heading>;
// }

// Here: styled.h1 creates a styled React component.

// IMPORTANT: This requires installing the styled-components package.

// 18. CSS VARIABLES

// CSS variables help reuse colours and values.

// CSS:

// :root {
//     --primary-color: blue;
//     --text-color: white;
// }

// .btn {
//     background-color: var(--primary-color);
//     color: var(--text-color);
// }

// Change a variable once and multiple elements can use the updated value.

// Useful for:
// - Themes.
// - Dark mode.
// - Consistent colours.
// - Reusable design systems.

// 19. DARK MODE USING REACT STATE

function DarkMode() {

    const [dark, setDark] = useState(false);

    return (
        <div className={dark ? "dark" : "light"}>

            <h1>React Theme</h1>

            <button onClick={() => setDark(!dark)}>
                Toggle Theme
            </button>

        </div>
    );
}

// CSS:

// .light {
//     background-color: white;
//     color: black;
//     min-height: 100vh;
// }

// .dark {
//     background-color: black;
//     color: white;
//     min-height: 100vh;
// }

// FLOW:

// Initially dark = false.
// Light theme appears.
// User clicks button.
// State changes to true.
// Dark class gets applied.
// Dark theme appears.

// 20. CSS TRANSITIONS
// Transition makes style changes smooth.

// CSS:

// .btn {
//     background-color: blue;
//     transition: background-color 0.3s ease;
// }

// .btn:hover {
//     background-color: red;
// }

// Without transition: Colour changes immediately.

// With transition: Colour changes smoothly over 0.3 seconds.

// 21. CSS ANIMATIONS
// Animation makes elements move or change automatically.

// CSS:

// @keyframes moveBox {

//     from {
//         transform: translateX(0);
//     }

//     to {
//         transform: translateX(100px);
//     }

// }

// .box {
//     animation: moveBox 2s infinite alternate;
// }

// JSX:

// <div className="box">Moving Box</div>

// IMPORTANT:

// @keyframes -> Defines animation steps.
// animation -> Applies animation.
// 2s -> Animation duration.
// infinite -> Repeats continuously.
// alternate -> Moves forward and backward.

// 22. IMPORTING CSS FILES
// You can import CSS in React using:

// import "./App.css";

// You can also import CSS into individual components.

// Example:

// Header.jsx
// Header.css

// Header.jsx:

// import "./Header.css";

// function Header() {
//     return <h1 className="header">My Website</h1>;
// }

// export default Header;

// Header.css:

// .header {
//     color: green;
// }

// IMPORTANT:

// Normal CSS is generally global.
// CSS Modules are locally scoped.

// 23. COMMON CSS PROPERTIES

// TEXT:

// color: red;
// font-size: 20px;
// font-weight: bold;
// text-align: center;
// text-decoration: none;
// text-transform: uppercase;
// line-height: 1.5;

// BACKGROUND:

// background-color: blue;
// background-image: url("image.jpg");
// background-size: cover;
// background-position: center;
// background-repeat: no-repeat;

// SIZE:

// width: 100%;
// height: 200px;
// max-width: 1200px;
// min-height: 100vh;

// SPACING:

// margin: 10px;
// padding: 20px;
// margin-top: 10px;
// padding-left: 20px;

// BORDER:

// border: 1px solid black;
// border-radius: 10px;
// border-color: red;

// DISPLAY:

// display: flex;
// display: grid;
// display: block;
// display: inline;
// display: inline-block;
// display: none;

// POSITION:

// position: static;
// position: relative;
// position: absolute;
// position: fixed;
// position: sticky;

// SHADOW:

// box-shadow: 0 4px 10px rgba(0,0,0,0.2);

// OPACITY:

// opacity: 0.5;

// 24. IMPORTANT DIFFERENCES
// class vs className:

// HTML uses class.
// React JSX uses className.

// Normal CSS vs Inline CSS:

// Normal CSS:
// Written in separate .css files.
// Supports hover, media queries and animations.

// Inline CSS:
// Written inside JSX.
// Uses JavaScript objects.
// Does not directly support CSS pseudo-classes
// or media queries.

// CSS vs CSS Modules:

// CSS:
// Global class names by default.

// CSS Modules:
// Locally scoped class names.

// CSS Modules vs Tailwind:

// CSS Modules:
// Write your own CSS in separate files.

// Tailwind:
// Use ready-made utility classes in JSX.

// Inline CSS vs Dynamic CSS:

// Inline CSS:
// style={{ color: "red" }}

// Dynamic CSS:
// style={{ color: isActive ? "green" : "red" }}


// 25. WHICH STYLING METHOD SHOULD YOU USE?

// Normal CSS:
// Best for learning CSS and traditional projects.

// CSS Modules:
// Good for component-based projects
// where you want locally scoped styles.

// Tailwind CSS:
// Good for fast development and utility-based styling.

// Bootstrap:
// Good when you want ready-made layouts and components.

// Styled Components:
// Useful when you prefer component-based CSS-in-JS.

// Inline CSS:
// Best for small dynamic styles.

// IMPORTANT:
// You don't need to use every method in one project.
// Choose a consistent approach.
