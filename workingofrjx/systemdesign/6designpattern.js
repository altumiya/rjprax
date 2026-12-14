// 1. DESIGN PATTERNS IN REACT

// Design patterns = Reusable ways to solve common coding problems.

// WHY USE THEM?
// - Organize code.
// - Avoid duplication.
// - Improve reusability.
// - Make applications easier to maintain and scale.

// React doesn't force one design pattern. We choose patterns according to project requirements.

// 2. SEPARATION OF CONCERNS (SoC)

// SoC = Keep different responsibilities in separate places.

// Example:
// Component  -> UI
// Custom Hook -> Logic and state
// Service     -> API calls
// Utils       -> Helper functions
// Context/Redux -> Shared state

// WHY?
// - Cleaner code.
// - Easier debugging.
// - Easier testing.
// - Reusable logic.
// - Easier maintenance.

// BAD:
// One component handles UI, API, validation and business logic.

// GOOD:
// Separate responsibilities into components, hooks and services.

// 3. ATOMIC DESIGN PATTERN

// Atomic Design = Build UI using small components and combine them into bigger components.

// It has 5 levels:

// 1. ATOMS
// Smallest UI elements.
// Example: Button, Input, Label, Icon.

// 2. MOLECULES
// Combination of atoms.
// Example: Search bar = Input + Button.

// 3. ORGANISMS
// Combination of molecules and atoms.
// Example: Header = Logo + Search bar + Navigation.

// 4. TEMPLATES
// Define the overall page layout.
// Example: Header + Sidebar + Main Content.

// 5. PAGES
// Actual pages containing real data.
// Example: Home page, Login page, Product page.

// FLOW:
// Atoms → Molecules → Organisms → Templates → Pages.

// WHY USE IT?
// - Reusable UI.
// - Consistent design.
// - Easier maintenance.
// - Better component organization.

// NOTE:
// Atomic Design is a UI organization pattern, not a mandatory React architecture.

// 4. CUSTOM HOOKS DESIGN PATTERN

// Custom Hook = A reusable JavaScript function that uses React hooks to share stateful logic.

// WHY USE IT?
// - Separate logic from UI.
// - Reuse logic across components.
// - Avoid duplicate code.
// - Keep components clean.

// RULES:
// - Name must start with "use".
// - Can use other React hooks.
// - Call only at the top level of components or hooks.
// - Cannot be called conditionally.

// EXAMPLE:

import { useState, useEffect } from "react";

function useCounter() {
    const [count, setCount] = useState(0);

    const increment = () => setCount(count + 1);

    return { count, increment };
}

// COMPONENT:

function Counter() {
    const { count, increment } = useCounter();

    return (
        <button onClick={increment}>
            {count}
        </button>
    );
}

// WHY?
// useCounter contains logic.
// Counter contains UI.

// IMPORTANT:
// Custom hooks share logic, NOT the same state.
// Each component calling useCounter gets its own state.

// 5. COMMON CUSTOM HOOK EXAMPLES

// useFetch()       -> Fetch API data.
// useLocalStorage() -> Manage localStorage.
// useDebounce()    -> Delay frequent updates.
// useAuth()        -> Authentication logic.
// useForm()        -> Form handling.
// useToggle()      -> Toggle true/false.
// useWindowSize()  -> Track screen size.

// NOTE:
// These are common custom hook patterns, not built-in hooks.


// 6. OTHER IMPORTANT REACT DESIGN PATTERNS

// 1. CONTAINER / PRESENTATIONAL PATTERN
// Container -> Handles data and logic.
// Presentational -> Displays UI.

// 2. COMPOUND COMPONENT PATTERN
// Multiple related components work together.
// Example: <Tabs>, <Tabs.List>, <Tabs.Panel>.

// 3. PROVIDER PATTERN
// Shares data with multiple components using Context.

// 4. HIGHER-ORDER COMPONENT (HOC)
// A function that takes a component and returns an enhanced component.

// 5. RENDER PROPS PATTERN
// Share logic through a function passed as a prop.

// NOTE:
// Custom hooks are generally preferred for sharing stateful logic in modern React.

// 7. COMPONENT COMPOSITION

// Composition = Build complex UI by combining smaller components.

// Example:

function Card({ children }) {
    return <div className="card">{children}</div>;
}

// Usage:

<Card>
    <h2>Product</h2>
    <p>Product description</p>
</Card>

// WHY?
// - Flexible components.
// - Reusable UI.
// - Less duplication.

// 8. REACT ARCHITECTURE: HOW EVERYTHING FITS TOGETHER

// Component  -> Displays UI.
// Custom Hook -> Handles reusable logic.
// Service     -> Handles API requests.
// Context/Redux -> Manages shared state.
// Utils       -> Handles reusable helper functions.
// Atomic Design -> Organizes UI components.
// Design Patterns -> Provide reusable solutions.
// SoC         -> Separates responsibilities.

// EXAMPLE: PRODUCT LISTING PAGE

// Page:
// ProductListing.jsx

// Components:
// ProductCard.jsx
// ProductFilter.jsx
// SearchBar.jsx

// Hooks:
// useProducts.js

// Services:
// productService.js

// Utils:
// formatPrice.js

// State:
// Redux / Context (if shared state is needed).

// FLOW:

// Page
//   ↓
// Components
//   ↓
// Custom Hooks
//   ↓
// Services
//   ↓
// Backend API

// Data returns to the components and UI updates.

// 9. IMPORTANT BEST PRACTICES

// - Keep components small and focused.
// - Avoid unnecessarily large components.
// - Reuse components when appropriate.
// - Separate UI, logic and API calls.
// - Avoid unnecessary prop drilling.
// - Use Context/Redux only when needed.
// - Avoid overengineering small applications.
// - Keep business logic separate from UI.
// - Use meaningful component and hook names.
// - Don't create components just for the sake of reuse.

// FINAL SUMMARY

// Design Patterns = Reusable solutions to common problems.

// Atomic Design = Organizes UI into 5 levels.

// Custom Hooks = Reuse stateful logic.

// Separation of Concerns = Separate different responsibilities.

// Component Composition = Build complex UI from smaller components.

// Provider Pattern = Share data across components.

// Container/Presentational = Separate logic and UI.

// HOC = Enhance components through functions.

// Render Props = Share logic through function props.

// MAIN GOAL:
// Clean + Reusable + Maintainable + Scalable React Code.
