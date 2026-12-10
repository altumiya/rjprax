/*              CUSTOM HOOKS IN REACT JS

1. WHAT IS A CUSTOM HOOK?

- A custom hook is a normal JavaScript function thatuses React hooks inside it.

- We create custom hooks to reuse stateful logic between multiple components.

- Instead of writing the same logic again and again in different components, we write it once in a
  custom hook and reuse it.

- Custom hooks help us:
    1. Reuse logic.
    2. Avoid code duplication.
    3. Keep components clean.
    4. Separate logic from UI.
    5. Make code easier to maintain and test.

IMPORTANT:
- Custom hooks share LOGIC, NOT STATE.
- Every component calling a custom hook gets its own independent state.

2. WHY DO WE NEED CUSTOM HOOKS?

Imagine two components need a counter.

Component 1:
const [count, setCount] = useState(0);

Component 2:
const [count, setCount] = useState(0);

Both components have the same counter logic.

Instead of repeating this logic, we can create one custom hook and use it in both components.

3. BASIC SYNTAX

// A custom hook name MUST start with "use".

function useMyHook() {

    // We can use React hooks here.

    return something;
}

// Using a custom hook:

function App() {

    const result = useMyHook();

    return <h1>{result}</h1>;
}

4. FIRST CUSTOM HOOK EXAMPLE (COUNTER)

// useCounter.js

import { useState } from "react";

function useCounter() {

    const [count, setCount] = useState(0);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    const decrement = () => {
        setCount(prev => prev - 1);
    };

    const reset = () => {
        setCount(0);
    };

    // Return state and functions.
    return {
        count,
        increment,
        decrement,
        reset
    };
}

export default useCounter;

// App.jsx

import useCounter from "./useCounter";

function App() {

    const { count, increment, decrement, reset } = useCounter();

    return (
        <>
            <h1>{count}</h1>

            <button onClick={increment}>+</button>

            <button onClick={decrement}>-</button>

            <button onClick={reset}>Reset</button>
        </>
    );
}

// WHAT HAPPENS?
// 1. App calls useCounter().
// 2. useCounter creates state.
// 3. It returns count and functions.
// 4. App uses those values.
// 5. Updating count causes App to re-render.

// IMPORTANT:
// The custom hook does not render UI.
// The component using it renders UI.

5. CUSTOM HOOKS CAN ACCEPT PARAMETERS

// Just like normal JavaScript functions, custom hooks can accept arguments.

// useCounter.js

import { useState } from "react";

function useCounter(initialValue = 0) {

    const [count, setCount] = useState(initialValue);

    const increment = () => {
        setCount(prev => prev + 1);
    };

    return { count, increment };
}

// App.jsx

function App() {

    const { count, increment } = useCounter(10);

    return (
        <>
            <h1>{count}</h1>
            <button onClick={increment}>Add</button>
        </>
    );
}

// Initial count will be 10.

6. CUSTOM HOOKS CAN RETURN MULTIPLE VALUES

// A custom hook can return:

// 1. An object:
return {
    data,
    loading,
    error
};

// 2. An array:
return [data, loading, error];

// 3. A single value:
return count;

// 4. A function:
return handleClick;

// Returning an object is useful when values have names.

// Returning an array is useful when using different variable names through destructuring.

7. CUSTOM HOOKS CAN USE OTHER CUSTOM HOOKS

// A custom hook can call:

// 1. useState()
// 2. useEffect()
// 3. useRef()
// 4. useMemo()
// 5. useCallback()
// 6. useContext()
// 7. Other custom hooks.

// Example:

function useMyData() {

    const counter = useCounter();

    const [name, setName] = useState("Altaf");

    return {
        counter,
        name,
        setName
    };
}

// Custom hooks can be combined to build more reusable and complex logic.

8. CUSTOM HOOK WITH useEffect (WINDOW RESIZE)

// useWindowSize.js

import { useState, useEffect } from "react";

function useWindowSize() {

    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {

        function handleResize() {
            setWidth(window.innerWidth);
        }

        // Listen for window resizing.
        window.addEventListener("resize", handleResize);

        // Remove event listener when component unmounts.
        return () => {
            window.removeEventListener("resize", handleResize);
        };

    }, []);

    return width;
}

// App.jsx

function App() {

    const width = useWindowSize();

    return <h1>Window Width: {width}px</h1>;
}

// WHY CUSTOM HOOK?
// We can use useWindowSize() in multiple components without repeating the resize logic.

9. CUSTOM HOOK FOR API FETCHING

// useFetch.js

import { useState, useEffect } from "react";

function useFetch(url) {

    const [data, setData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState(null);

    useEffect(() => {

        const controller = new AbortController();

        async function fetchData() {

            try {

                setLoading(true);
                setError(null);

                const response = await fetch(url, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Something went wrong");
                }

                const result = await response.json();

                setData(result);

            } catch (err) {

                // Ignore errors caused by aborting.
                if (err.name !== "AbortError") {
                    setError(err.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchData();

        // Cancel request if component unmounts
        // or URL changes.
        return () => {
            controller.abort();
        };

    }, [url]);

    return { data, loading, error };
}

// App.jsx

function App() {

    const { data, loading, error } =
        useFetch("https://jsonplaceholder.typicode.com/users");

    if (loading) return <h1>Loading...</h1>;

    if (error) return <h1>{error}</h1>;

    return (
        <>
            {data.map(user => (
                <h2 key={user.id}>{user.name}</h2>
            ))}
        </>
    );
}

// BENEFITS:
// No need to repeat fetching logic.
// Reuse the same hook with different URLs.
// Loading, data and error logic stay together.

// IMPORTANT:
// This is a basic reusable fetching example.
// Production fetching may also need caching,
// request deduplication and race-condition handling.

10. CUSTOM HOOK FOR FORM INPUTS

// useInput.js

import { useState } from "react";

function useInput(initialValue = "") {

    const [value, setValue] = useState(initialValue);

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    const reset = () => {
        setValue(initialValue);
    };

    return {
        value,
        onChange: handleChange,
        reset
    };
}

// App.jsx

function App() {

    const name = useInput("");
    const email = useInput("");

    return (
        <>
            <input
                value={name.value}
                onChange={name.onChange}
                placeholder="Name"
            />

            <input
                value={email.value}
                onChange={email.onChange}
                placeholder="Email"
            />

            <button onClick={name.reset}>Reset Name</button>

            <h3>{name.value}</h3>
        </>
    );
}
// Each useInput() call has independent state.

11. CUSTOM HOOKS AND STATE SHARING

// VERY IMPORTANT INTERVIEW CONCEPT.

// Suppose two components use the same custom hook.

// Component A:
const { count } = useCounter();

// Component B:
const { count } = useCounter();

// Do both components share the same count?

// NO.

// Each custom hook call creates independent state.

// Example:
// Component A count = 5
// Component B count = 2

// Updating Component A does not automatically
// update Component B.

// WHY?
// Because each component gets its own hook state.

// HOW TO SHARE STATE BETWEEN COMPONENTS?

// 1. Lift state up to a common parent.
// 2. Pass state through props.
// 3. Use Context API.
// 4. Use a state management library like Redux.

// IMPORTANT:
// Custom hooks share reusable logic, not automatically shared state.

12. CUSTOM HOOK VS NORMAL FUNCTION

// NORMAL FUNCTION:

function add(a, b) {
    return a + b;
}

// It performs normal JavaScript operations.

// CUSTOM HOOK:

function useCounter() {

    const [count, setCount] = useState(0);

    return { count, setCount };
}

// It can use React hooks and manage component-specific React state.

// DIFFERENCE:

// Normal function:
// - General JavaScript logic.
// - Cannot directly call React hooks.

// Custom hook:
// - Reuses React-related logic.
// - Can call other React hooks.
// - Must follow Rules of Hooks.

13. CUSTOM HOOK VS COMPONENT

// COMPONENT:

function Counter() {

    const [count, setCount] = useState(0);

    return <h1>{count}</h1>;
}

// A component returns JSX/UI.

// CUSTOM HOOK:

function useCounter() {

    const [count, setCount] = useState(0);

    return { count, setCount };
}

// A custom hook returns values/functions.

// DIFFERENCE:

// Component = UI + Logic.
// Custom Hook = Reusable Logic.

// A custom hook does not create a component.
// It cannot directly return JSX as a replacement for a component.

14. RULES OF CUSTOM HOOKS

// RULE 1:
// Custom hook names must start with "use".

// Correct:
function useCounter() {}

// Incorrect:
function counterHook() {}


// RULE 2:
// Call custom hooks only at the top level
// of React components or other custom hooks.

// Correct:
function App() {
    const data = useFetch("/api/users");
}


// RULE 3:
// Do not call hooks inside conditions.

// WRONG:
if (condition) {
    const [count, setCount] = useState(0);
}


// RULE 4:
// Do not call hooks inside loops.

// WRONG:
for (let i = 0; i < 5; i++) {
    useCounter();
}


// RULE 5:
// Do not call hooks inside normal JavaScript functions.

// WRONG:
function calculate() {
    const [count, setCount] = useState(0);
}


// RULE 6:
// Do not call hooks inside event handlers.

// WRONG:
function handleClick() {
    const [count, setCount] = useState(0);
}


// RULE 7:
// Custom hooks can call other custom hooks, but must follow all Rules of Hooks.

// RULE 8:
// Call custom hooks from React components or other custom hooks, not ordinary functions.

15. WHERE SHOULD WE CREATE CUSTOM HOOKS?

// There is no compulsory folder.

// Common project structure:

// src/
// |
// |-- components/
// |    |-- Navbar.jsx
// |    |-- Footer.jsx
// |
// |-- hooks/
// |    |-- useCounter.js
// |    |-- useFetch.js
// |    |-- useWindowSize.js
// |
// |-- App.jsx
// |-- main.jsx

// Best practice:
// Keep reusable custom hooks inside a hooks folder.

// You can also create them in separate files or keep small hooks in the same file.

16. NAMING CONVENTIONS

// Always start custom hook names with "use".

// Examples:

// useCounter()
// useFetch()
// useLocalStorage()
// useWindowSize()
// useDebounce()
// useToggle()
// useInput()
// useAuth()
// useOnlineStatus()
// usePrevious()

// The "use" prefix allows React and linting tools to identify functions that may use hooks.

17. CUSTOM HOOK WITH LOCAL STORAGE

// useLocalStorage.js

import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {

    const [value, setValue] = useState(() => {

        const saved = localStorage.getItem(key);

        return saved !== null
            ? JSON.parse(saved)
            : initialValue;

    });

    useEffect(() => {

        localStorage.setItem(key, JSON.stringify(value));

    }, [key, value]);

    return [value, setValue];
}


// App.jsx

function App() {

    const [name, setName] = useLocalStorage("name", "");

    return (
        <input
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
    );
}

// BENEFIT:
// The value remains saved even after refreshing the browser.

// IMPORTANT:
// This browser-only example needs extra handling for server-side rendering and invalid stored JSON.

18. CUSTOM HOOK WITH useContext

// Custom hooks can make Context API easier to use.

// useAuth.js

import { useContext } from "react";
import { AuthContext } from "./AuthContext";

function useAuth() {

    return useContext(AuthContext);

}

export default useAuth;


// App.jsx

function Profile() {

    const { user, login, logout } = useAuth();

    return <h1>{user?.name}</h1>;
}

// BENEFIT:
// Instead of importing useContext and AuthContext
// in every component, we simply call useAuth().

// IMPORTANT:
// The component must be inside the corresponding
// AuthContext Provider.

19. CUSTOM HOOKS AND PERFORMANCE

// Custom hooks do not automatically make an application faster.
// They mainly help reuse and organize logic.
// If needed, custom hooks can use:

// useMemo()     -> Cache calculated values.
// useCallback() -> Cache function references.
// React.memo()  -> Avoid some unnecessary child renders.

// IMPORTANT:
// Do not use these everywhere unnecessarily. Optimize only when there is a real performance need.

20. DO CUSTOM HOOKS CAUSE RE-RENDERS?

// YES, when their internal state changes.

// Example:

function useCounter() {

    const [count, setCount] = useState(0);

    return {
        count,
        increment: () => setCount(count + 1)
    };
}

// When setCount() updates state:
// 1. React schedules a re-render of the component.
// 2. The component calls useCounter() again.
// 3. The updated count is returned.
// 4. React updates the UI.

// IMPORTANT:
// The custom hook itself does not independently render anything. Its calling component re-renders.

21. CAN WE USE CUSTOM HOOKS IN MULTIPLE COMPONENTS?

// YES.

// Example:

function Navbar() {

    const { count } = useCounter();

    return <h1>{count}</h1>;
}

function Dashboard() {

    const { count } = useCounter();

    return <h1>{count}</h1>;
}

// Both use the same custom hook. But each gets its own independent state.

22. WHEN SHOULD WE CREATE CUSTOM HOOKS?

// Create a custom hook when:

// 1. Multiple components repeat the same logic.
// 2. You want to separate logic from UI.
// 3. You want reusable stateful behavior.
// 4. You want to simplify large components.
// 5. You want to organize API, form or event logic.

// Examples:

// API fetching.
// Form handling.
// Authentication.
// Window resize.
// Online/offline detection.
// Local storage.
// Debouncing.
// Pagination.
// Infinite scrolling.
// Geolocation.
// Mouse position.
// Keyboard events.
// WebSocket connections.

// DO NOT create a custom hook just to wrap every single useState() unnecessarily.

23. COMMON MISTAKES

// 1. Not starting the name with "use".

// 2. Calling hooks conditionally.

// 3. Calling hooks inside loops.

// 4. Expecting two hook calls to share state.

// 5. Returning JSX when the intention is to create reusable logic.

// 6. Forgetting useEffect cleanup for subscriptions and event listeners.

// 7. Forgetting dependencies in useEffect.

// 8. Assuming custom hooks automatically improve performance.

// 9. Creating custom hooks for logic that does not need React hooks or reuse.

// 10. Mutating state directly inside custom hooks.

24. IMPORTANT INTERVIEW QUESTIONS

// Q1. What is a custom hook?
// A custom hook is a reusable JavaScript function that uses React hooks to share stateful logic
// between multiple components.


// Q2. Why do we use custom hooks?
// To reuse logic, avoid duplication, separate business logic from UI and improve maintainability.


// Q3. Can custom hooks use useState and useEffect?
// Yes. They can use built-in React hooks and other custom hooks.


// Q4. Can custom hooks return JSX?
// Technically, a function can return JSX, but then it is generally better to create a component.
// Custom hooks are intended to reuse logic, not render UI.


// Q5. Do custom hooks share state?
// No. Every call gets independent state unless shared state is provided through Context,
// a parent component or an external store.


// Q6. Can one custom hook call another custom hook?
// Yes. Custom hooks can call other custom hooks.


// Q7. Can we pass arguments to custom hooks?
// Yes. They work like normal JavaScript functions.


// Q8. Can custom hooks use conditional logic?
// Yes, normal conditional logic is allowed.But hooks themselves must not be called conditionally.


// Q9. Can we use custom hooks outside components?
// No. Hooks must be called inside React components or other custom hooks.


// Q10. Do custom hooks improve performance?
// Not automatically. Their main purpose is code reuse and separation of concerns.


// Q11. Can custom hooks return arrays and objects?
// Yes. They can return any JavaScript value.


// Q12. Are custom hooks a replacement for Context API?
// No. Custom hooks reuse logic. Context API helps share values across components.


// Q13. Can we create custom hooks without useState?
// Yes. A custom hook can use useEffect, useContext, useRef or other hooks without useState.
// It can also simply compose other hooks.


// Q14. Can a custom hook be async?
// The custom hook itself should not be declared async.
// It can contain async functions and useEffect to manage asynchronous operations.


// Q15. Does a custom hook need a separate file?
// No. Separate files are a common organizational practice, not a React requirement.


25. MOST IMPORTANT DIFFERENCE TO REMEMBER

// COMPONENT:
// Responsible for displaying UI.

// CUSTOM HOOK:
// Responsible for reusable React logic.

// CONTEXT API:
// Shares values/state across a component tree.

// REDUX:
// Manages shared application state.

// NORMAL FUNCTION:
// Performs ordinary JavaScript operations.

// CUSTOM HOOK:
// Reuses logic involving React hooks.

                 FINAL SUMMARY

// 1. Custom hooks are reusable JavaScript functions.

// 2. Their names must start with "use".

// 3. They allow us to reuse stateful logic.

// 4. They can use useState, useEffect, useRef, useContext and other hooks.

// 5. They can accept parameters.

// 6. They can return arrays, objects, values or functions.

// 7. They can call other custom hooks.

// 8. Every hook call has its own independent state.

// 9. They share logic, NOT automatically shared state.

// 10. They do not render UI; components render UI.

// 11. They follow all Rules of Hooks.

// 12. They improve code organization and maintainability.

// 13. They do not automatically improve performance.

// 14. Common examples include useFetch, useCounter, useLocalStorage, useDebounce and useAuth.

// GOLDEN INTERVIEW LINE:

// "Custom hooks allow us to extract and reuse
// stateful logic across React components without
// duplicating code. Each custom hook call maintains
// its own independent state."
*/