// 1. WHAT ARE HOOKS IN REACT?

// Hooks are special functions provided by React.

// They allow functional components to use React features like state, lifecycle behaviour, context, etc.

// Earlier, many React features required class components. Hooks allow us to use those features in normal functions.

// Examples of React hooks:

// useState()   -> Stores data and updates the UI.
// useEffect()  -> Performs side effects.
// useContext() -> Shares data between components.
// useRef()     -> Stores values or accesses DOM elements.
// useMemo()    -> Remembers calculated results.
// useCallback()-> Remembers function references.

// 2. WHY DO WE NEED HOOKS?

// Imagine we have a button.
// When clicked, we want to increase a number.
// Normal JavaScript variable:

let count = 0;

count++;

// Problem:
// React does not automatically update the screen when a normal variable changes.

// Solution: useState()

// const [count, setCount] = useState(0);

// Now React remembers the value. Whenever setCount() changes it, React updates the UI.
// Hooks help us use React features inside functional components.

// 3. HOW TO IDENTIFY A HOOK?

// Most React hooks start with the word "use".

// Examples:
// useState()
// useEffect()
// useContext()
// useRef()
// useMemo()
// useCallback()

// Custom hooks also start with "use".
// Example: useFetch(), useAuth().

// IMPORTANT RULES:

// 1. Call hooks at the TOP LEVEL of a component.

// CORRECT:
function Example() {
    // const [count, setCount] = useState(0);
}

// WRONG:
// if (condition) {
//     useState(0);
// }

// 2. Never call hooks inside loops or conditions.

// 3. Call hooks inside:
//    - React functional components.
//    - Custom hooks.

// 4. Don't call hooks inside normal JavaScript functions.
// 5. Keep hook calls in the same order on every render.

// 4. WHAT IS useEffect?

// useEffect is a React hook. It is used to perform SIDE EFFECTS.

// First understand what a side effect means.

// A component mainly does two things:

// 1. Takes data (state and props).
// 2. Displays UI on the screen.

// Sometimes we also need to perform work outside the normal UI rendering process.

// Examples:

// - Fetching data from an API.
// - Starting a timer.
// - Setting up an event listener.
// - Connecting to a server.
// - Updating the document title.
// - Subscribing to something.
// - Cleaning up a timer or event listener.

// These are called SIDE EFFECTS.

// WHY?

// Because they interact with something outside the component's normal rendering calculation.

// Example:
// React component displays a user's name.
// But we also want to change the browser tab title.
// Changing document.title is a side effect.
// useEffect helps us handle this work.

// 5. useEffect SYNTAX

// First import useEffect:

// import { useEffect } from "react";

// Basic syntax:

// useEffect(() => {

//     // Side effect code goes here.

// }, []);

// Explanation:

// useEffect(
//     () => {          // Function containing the effect.
//         // Work to perform.
//     },
//     []               // Dependency array.
// );

// React runs the effect after the component commits its changes to the screen.
// The dependency array decides WHEN the effect runs.

// 6. CODE INSIDE AND OUTSIDE useEffect

function InsideOutside() {

    const [count, setCount] = useState(0);

    // OUTSIDE useEffect:

    console.log("Component rendered");

    // This runs every time the component renders.

    useEffect(() => {

        // INSIDE useEffect:

        console.log("Effect executed");

    }, []);

    // This effect runs after the initial mount.
    // In development Strict Mode, it may run an
    // additional setup/cleanup cycle.

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}

// REMEMBER:

// Outside useEffect:
// Runs during every render.

// Inside useEffect:
// Runs according to its dependency array.

// Don't put side effects directly in the component body. Rendering should remain predictable.

// 7. THREE MAIN WAYS TO USE useEffect

// WAY 1: WITHOUT DEPENDENCY ARRAY

useEffect(() => {

    // Runs after EVERY committed render.

});

// No dependency array means:
// Initial render -> runs.
// State update -> runs.
// Props update -> runs.
// Any other re-render -> runs.

// WAY 2: EMPTY DEPENDENCY ARRAY []

useEffect(() => {

    // Runs after the initial mount.

}, []);

// Empty array means:
// React has no reactive dependencies to watch.

// Common uses:
// - Initial API request.
// - Setting up an event listener.
// - Starting a timer.

// Cleanup runs when the component unmounts.

// IMPORTANT:
// In React Strict Mode, development may perform an extra setup -> cleanup -> setup cycle.
// This helps identify incorrect effects.

// WAY 3: WITH DEPENDENCIES

useEffect(() => {

    // Runs after the initial mount. Runs again when a dependency changes.

}, [count]);

// Example:
// Initially count = 0 -> effect runs.
// count becomes 1 -> effect runs.
// count becomes 2 -> effect runs.
// count stays 2 -> no new effect.

// React compares dependencies using Object.is().

// 8. useEffect WITH useState

function Counter() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        console.log("Count changed:", count);

    }, [count]);

    // Whenever count changes, the effect runs.

    return (
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
    );
}

// FLOW:

// 1. Component renders.
// 2. React displays the button.
// 3. useEffect runs after commit.
// 4. User clicks the button.
// 5. setCount updates the state.
// 6. Component renders again.
// 7. React checks the dependency [count].
// 8. If count changed, effect runs again.

// 9. useEffect WITH PROPS

// Props are data received from a parent component.
// We can use props inside useEffect.

// Example:

function User({ name }) {

    useEffect(() => {

        console.log("User name changed:", name);

    }, [name]);

    // Effect runs when the name prop changes.

    return <h2>Hello {name}</h2>;
}


// Parent component:

function App() {

    const [username, setUsername] = useState("Altaf");

    return (
        <>
            <User name={username} />

            <button onClick={() => setUsername("Rahul")}>
                Change Name
            </button>
        </>
    );
}

// FLOW:

// Parent passes name="Altaf".
// User component receives the prop.
// useEffect runs.

// Parent changes username to "Rahul".
// User receives the new prop.
// useEffect runs again because name changed.

// 10. MULTIPLE DEPENDENCIES IN ONE useEffect

function Product() {

    const [price, setPrice] = useState(100);
    const [quantity, setQuantity] = useState(1);

    useEffect(() => {

        console.log("Price:", price);
        console.log("Quantity:", quantity);

        console.log("Total:", price * quantity);

    }, [price, quantity]);

    // Both dependencies are watched.

    // If price changes -> effect runs.
    // If quantity changes -> effect runs.
    // If both change -> effect runs once after the render.

    return (
        <>
            <button onClick={() => setPrice(price + 10)}>
                Increase Price
            </button>

            <button onClick={() => setQuantity(quantity + 1)}>
                Increase Quantity
            </button>
        </>
    );
}

// 11. WHY USE MULTIPLE useEffect HOOKS?

// IMPORTANT:

// We can put multiple dependencies inside one useEffect.
// But we can ALSO create multiple useEffect hooks.

// Why?

// Because different effects may have different jobs and different conditions for running.

// EXAMPLE:

function Dashboard() {

    const [count, setCount] = useState(0);
    const [username, setUsername] = useState("Altaf");

    // EFFECT 1: Handles count changes.

    useEffect(() => {

        console.log("Count updated:", count);

    }, [count]);


    // EFFECT 2: Handles username changes.

    useEffect(() => {

        document.title = username;

    }, [username]);


    // EFFECT 3: Runs on mount and handles cleanup.

    useEffect(() => {

        console.log("Dashboard mounted");

        return () => {
            console.log("Dashboard unmounted");
        };

    }, []);

    return <h1>{username} - {count}</h1>;
}

// WHY NOT PUT EVERYTHING IN ONE useEffect?

// We COULD do this:

// useEffect(() => {
//     console.log(count);
//     document.title = username;
// }, [count, username]);

// But now BOTH changes trigger BOTH operations.

// If only count changes: document.title also gets updated unnecessarily.

// If only username changes: count-related work also runs unnecessarily.

// Better approach: Separate effects when they represent separate jobs.

// BENEFITS OF MULTIPLE useEffect:

// 1. Cleaner code.
// 2. Different dependencies for different jobs.
// 3. Easier debugging.
// 4. Easier cleanup.
// 5. Avoid unnecessary operations.

// RULE:
// One useEffect for one logically related side effect.
// Multiple dependencies in the SAME effect are perfectly fine when those values are required for the same job.

// 12. WHAT IS THE LIFECYCLE OF A REACT COMPONENT?

// Think of a React component like a human.

// A human has three main stages:

// 1. BIRTH       -> Mounting.
// 2. LIVING      -> Updating.
// 3. DEATH       -> Unmounting.

// React components also have these stages.

// ------------------- MOUNTING -------------------------

// Mounting means the component appears on the screen for the first time.

// Example:

function Welcome() {

    useEffect(() => {

        console.log("Component mounted");

    }, []);

    return <h1>Welcome</h1>;
}

// FLOW:

// Component is created.
// React renders it.
// React commits it to the screen.
// useEffect runs.

// Empty dependency array is commonly used for effects that need to start on mounting.

// ------------------- UPDATING -------------------------

// Updating means something changes in the component.
// Common reasons:

// 1. State changes.
// 2. Parent sends new props.
// 3. Parent re-renders and this component also re-renders.

// Example:

function Counter() {

    const [count, setCount] = useState(0);

    useEffect(() => {

        console.log("Count updated:", count);

    }, [count]);

    return (
        <button onClick={() => setCount(count + 1)}>
            {count}
        </button>
    );
}

// FLOW:

// Initial render -> effect runs.
// Click button -> state changes.
// Component renders again.
// React checks [count].
// If changed -> effect runs again.

// ------------------- UNMOUNTING -----------------------
// Unmounting means the component is removed from the screen.

// Example:

function Timer() {

    useEffect(() => {

        console.log("Timer started");

        return () => {

            console.log("Timer stopped");

        };

    }, []);

    return <h2>Timer Component</h2>;
}

// When Timer appears:
// Effect starts.

// When Timer is removed:
// Cleanup function runs.

// WHY CLEANUP?

// Imagine starting a timer.

// If the component disappears but the timer continues, it wastes resources.

// Cleanup stops the timer.

// 13. WHAT IS CLEANUP FUNCTION?

// A cleanup function is returned from useEffect.

// Syntax:

useEffect(() => {

    // Start something.

    return () => {

        // Stop or clean up something.

    };

}, []);

// Common cleanup uses:

// - Stop timers.
// - Remove event listeners.
// - Cancel or ignore outdated requests.
// - Disconnect subscriptions.
// - Close connections.

// Example with setInterval:

function TimerExample() {

    const [seconds, setSeconds] = useState(0);

    useEffect(() => {

        const timer = setInterval(() => {

            setSeconds(prev => prev + 1);

        }, 1000);

        // Cleanup:

        return () => {
            clearInterval(timer);
        };

    }, []);

    return <h2>{seconds}</h2>;
}

// WHY USE prev => prev + 1?

// It uses the latest state value. It avoids depending on an old count value.

// FLOW:

// Component mounts.
// Timer starts.
// Every second, state increases.
// Component unmounts.
// Cleanup clears the timer.

// 14. CLEANUP WHEN DEPENDENCIES CHANGE

function Search({ searchTerm }) {

    useEffect(() => {

        console.log("Searching for:", searchTerm);

        return () => {

            console.log("Cleaning previous search");

        };

    }, [searchTerm]);

    return <h2>{searchTerm}</h2>;
}

// IMPORTANT:

// Suppose searchTerm changes from "React" to "JavaScript".

// React performs:

// 1. Previous cleanup runs.
// 2. New effect runs with "JavaScript".

// Cleanup does NOT only run on unmount.

// It also runs before an effect runs again because one of its dependencies changed.

// This is very important.

// 15. USEEFFECT WITH API FETCHING

// One of the most common uses of useEffect.

// Example:

function Users() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function fetchUsers() {

            try {

                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await response.json();

                setUsers(data);

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        }

        fetchUsers();

    }, []);

    // API request runs after initial mounting.

    if (loading) return <h2>Loading...</h2>;

    if (error) return <h2>{error}</h2>;

    return (
        <div>
            {users.map(user => (
                <h3 key={user.id}>{user.name}</h3>
            ))}
        </div>
    );
}

// IMPORTANT:

// Don't make the useEffect callback itself async.

// WRONG:
// useEffect(async () => {
//     const data = await fetch(url);
// }, []);

// WHY?

// useEffect expects its callback to return either:
// - Nothing.
// - A cleanup function.

// An async function always returns a Promise.

// So create an async function INSIDE useEffect and call that function.

// 16. USEEFFECT WITH EVENT LISTENERS

function WindowSize() {

    const [width, setWidth] = useState(window.innerWidth);

    useEffect(() => {

        function updateWidth() {
            setWidth(window.innerWidth);
        }

        // Add event listener.

        window.addEventListener("resize", updateWidth);

        // Remove event listener.

        return () => {
            window.removeEventListener("resize", updateWidth);
        };

    }, []);

    return <h2>Width: {width}</h2>;
}

// Why cleanup?

// Otherwise, old event listeners can remain active after the component is removed.

// For server-side rendering, avoid accessing window directly during the initial render.

// 17. DEPENDENCY ARRAY: IMPORTANT RULES

// RULE 1:

useEffect(() => {

    console.log("Every render");

});

// No array = after every committed render.


// RULE 2:

useEffect(() => {

    console.log("Initial mount");

}, []);

// Empty array = after initial mount.
// Development Strict Mode can run an extra setup cycle.


// RULE 3:

useEffect(() => {

    console.log("Count changed");

}, [count]);

// Runs on mount and whenever count changes.


// RULE 4:

useEffect(() => {

    console.log("Values changed");

}, [count, username, price]);

// Runs on mount and whenever ANY dependency changes.


// RULE 5:

// All reactive values used inside the effect should normally be included in its dependency array.

// Reactive values include:
// - Props.
// - State.
// - Variables and functions declared inside the component.

// Don't remove dependencies just to stop an effect from running. Restructure the code instead.

// 18. COMMON MISTAKES

// MISTAKE 1: Missing dependency.

useEffect(() => {

    console.log(count);

}, []);

// Problem:
// If count changes, this effect won't run again.
// It also captures the initial count.

// Correct:

useEffect(() => {

    console.log(count);

}, [count]);


// MISTAKE 2: Infinite loop.

useEffect(() => {

    setCount(count + 1);

}, [count]);

// Problem:
// count changes.
// Effect runs.
// Effect changes count again.
// Effect runs again.
// This continues indefinitely.

// Don't update a dependency unnecessarily inside its effect.

// MISTAKE 3: Using useEffect for simple calculations.

// NOT NECESSARY:

// const [total, setTotal] = useState(0);

// useEffect(() => {
//     setTotal(price * quantity);
// }, [price, quantity]);

// BETTER:

// const total = price * quantity;

// WHY?

// total is directly calculated from existing state.
// No side effect is required.
// Avoid unnecessary state and extra renders.

// MISTAKE 4: Using useEffect for button clicks.

// NOT NECESSARY:

// useEffect(() => {
//     if (isClicked) {
//         console.log("Button clicked");
//     }
// }, [isClicked]);

// BETTER:

// function handleClick() {
//     console.log("Button clicked");
// }

// <button onClick={handleClick}>Click</button>

// WHY?

// Button clicks are user events.
// Handle them directly in event handlers.

// UseEffect is for synchronizing with external systems, not for handling every user action.

// MISTAKE 5: Forgetting cleanup.

// WRONG:

// useEffect(() => {
//     setInterval(() => {
//         console.log("Running");
//     }, 1000);
// }, []);

// Problem:
// Timer continues even after component unmounts.

// BETTER:

// useEffect(() => {
//     const timer = setInterval(() => {
//         console.log("Running");
//     }, 1000);

//     return () => clearInterval(timer);
// }, []);

// 19. REACT STRICT MODE AND USEEFFECT

// React Strict Mode helps find problems in development.

// In development, React may perform:

// Setup -> Cleanup -> Setup.

// This can make an empty-dependency effect appear to execute twice.

// It is intentional.

// It helps check whether your effect and cleanup work correctly.

// IMPORTANT:
// Don't use a random flag to prevent the second execution.
// Make your effect safe to start and clean up.
// Production does not perform this extra Strict Mode development check.

// 20. QUICK REVISION

// HOOKS:
// Special React functions that provide React features to functional components.

// useState:
// Stores data and updates UI.

// useEffect:
// Synchronizes a component with external systems.

// SIDE EFFECT:
// Work outside normal UI rendering.

// MOUNTING:
// Component appears for the first time.

// UPDATING:
// State or props change and component re-renders.

// UNMOUNTING:
// Component is removed from the screen.

// DEPENDENCY ARRAY:
// Tells React which values should trigger the effect.

// []:
// No reactive dependencies.

// [count]:
// Runs when count changes.

// [count, name]:
// Runs when either count or name changes.

// NO ARRAY:
// Runs after every committed render.

// CLEANUP:
// Stops or removes previous work.

// MULTIPLE USEEFFECT:
// Separate unrelated effects to keep code organized.

// IMPORTANT DIFFERENCE:

// Event handler:
// Runs because the user performs an action.

// useEffect:
// Runs because the component has mounted or its dependencies have changed.

// RENDER:
// Calculate what UI should look like.

// useEffect:
// Synchronize with external systems after commit.

// useEffect compares dependencies using reference equality (Object.is).
// Objects get a new reference on every render, even if their values are identical.
// This can repeatedly trigger useEffect and cause infinite loops.
// FIX: Move the object inside useEffect or useMemo to stabilize its reference.
// Prefer primitive dependencies whenever possible.

// ❌ OBJECT DEPENDENCY TRAP

const user = { name: "Altaf" };

useEffect(() => {
    console.log("Effect runs");
}, [user]);

// Every render creates a NEW object reference.
// React detects a changed dependency and runs useEffect again.

// ✅ FIX 1: Use primitive dependencies

useEffect(() => {
    console.log("Effect runs");
}, [user.name]);

// ✅ FIX 2: Use useMemo to stabilize object reference

const user = useMemo(() => ({ name: "Altaf" }), []);

useEffect(() => {
    console.log("Effect runs");
}, [user]);

// WHY DOES useEffect RUN TWICE?

useEffect(() => {
    console.log("Effect executed");

    return () => {
        console.log("Cleanup executed");
    };
}, []);

// In React Strict Mode (development):
// 1. Effect runs.
// 2. Cleanup runs.
// 3. Effect runs again.

// WHY?
// React checks whether your Effect handles setup and cleanup correctly and helps detect potential bugs.

// IMPORTANT:
// - Happens in development with Strict Mode.
// - Does NOT happen this way in production.
// - It is intentional React behaviour.

// FIX?
// Don't remove StrictMode just to avoid double execution.
// Write proper cleanup logic and make Effects safe to rerun.
