DAY 10 – REACT ARCHITECTURE & COMPONENT LIFECYCLE

1. COMPONENT-BASED ARCHITECTURE

// WHAT?
// React divides UI into small, reusable components.

// WHY?
// - Reusability: Use components multiple times.
// - Maintainability: Easier to modify individual components.
// - Scalability: Easier to manage large applications.
// - Readability: Smaller, organized code.

// EXAMPLE:

function App() {
  return (
    <>
      <Navbar />
      <ProductList />
      <Footer />
    </>
  );
}

function Navbar() {
  return <h2>My Store</h2>;
}

function ProductList() {
  return <h2>Products</h2>;
}

function Footer() {
  return <h2>Footer</h2>;
}

// HIERARCHY:
//
//       App
//        |
//   -------------
//   |     |     |
// Navbar Product Footer
//         List
//
// Parent components compose child components. Each component can maintain its own state.

// 2. HOW REACT ARCHITECTURE WORKS

// User Interaction
//       |
//       v
// State / Props / Context Change
//       |
//       v
// React schedules rendering
//       |
//       v
// Component renders (calculates UI)
//       |
//       v
// Reconciliation (determines required changes)
//       |
//       v
// Commit (applies necessary DOM changes)
//       |
//       v
// Browser displays updated UI

// IMPORTANT:
// Components describe what UI should look like. React manages rendering and DOM updates.
// Reconciliation determines what needs updating.

// 3. FUNCTIONAL VS CLASS COMPONENTS

// FUNCTIONAL COMPONENT:
// - Defined using JavaScript functions.
// - Uses Hooks for state and effect management.
// - Preferred approach in modern React.

import { useState, useEffect } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      {count}
    </button>
  );
}

// CLASS COMPONENT:
// - Defined using ES6 classes.
// - Extends React.Component.
// - Uses this.state and this.setState().
// - Uses lifecycle methods.

class Counter extends React.Component {
  state = { count: 0 };

  render() {
    return (
      <button
        onClick={() =>
          this.setState({ count: this.state.count + 1 })
        }
      >
        {this.state.count}
      </button>
    );
  }
}

// DIFFERENCES:
//
// Functional          Class
// ------------------------------------------------
// Function             ES6 class
// Hooks                Lifecycle methods
// useState()           this.state
// State setter         this.setState()
// No this required     Uses this
//
// IMPORTANT:
// Hooks cannot be called inside class components. Functional components are preferred in modern React.

// 4. COMPONENT LIFECYCLE

// Every component goes through three main phases:

// 1. MOUNTING
//    Component is created and inserted into the DOM.

// 2. UPDATING
//    Component re-renders due to relevant state,props or Context changes.

// 3. UNMOUNTING
//    Component is removed from the DOM.

// FLOW:
// Mounting → Updating → Updating → Unmounting

// 5. CLASS COMPONENT LIFECYCLE METHODS

// MOUNTING:
// componentDidMount() runs after initial mounting.

// Common use:
// - Initial API requests.
// - Starting timers.
// - Setting up subscriptions.

class User extends React.Component {

  componentDidMount() {
    console.log("Component Mounted");
  }

  componentDidUpdate() {
    console.log("Component Updated");
  }

  componentWillUnmount() {
    console.log("Component Unmounted");
  }

  render() {
    return <h1>User Profile</h1>;
  }
}

// componentDidMount():
// Runs after initial mounting only.

// componentDidUpdate():
// Runs after subsequent updates, not initial mounting.

// componentWillUnmount():
// Runs before the component is removed.

// IMPORTANT:
// Calling setState() unconditionally inside
// componentDidUpdate() can cause an infinite loop.


// 6. FUNCTIONAL COMPONENT LIFECYCLE USING useEffect()

// useEffect() handles side effects and their cleanup.

// A. MOUNTING:

useEffect(() => {
  console.log("Mounted");
}, []);

// Empty dependency array:
// Effect runs after initial mount.
// Cleanup runs when component unmounts.


// B. UPDATING:

useEffect(() => {
  console.log("Count changed");
}, [count]);

// Runs after initial mount.
// Runs again when count changes.


// C. EVERY COMMITTED RENDER:

useEffect(() => {
  console.log("Rendered");
});

// No dependency array:
// Runs after every committed render.


// D. UNMOUNTING:

useEffect(() => {
  return () => {
    console.log("Component Unmounted");
  };
}, []);

// Cleanup executes when component unmounts.


// IMPORTANT COMPARISON:
//
// Class Component          Functional Component
// ------------------------------------------------
// componentDidMount()      useEffect(..., [])
// componentDidUpdate()     Dependency-based useEffect()
// componentWillUnmount()   useEffect() cleanup
//
// These are conceptual equivalents, not exact replacements.
// useEffect is a general mechanism for managing effects.


// 7. CLEANUP FUNCTION

// WHAT?
// Cleanup releases resources created by an effect.

// WHY?
// Prevents memory/resource leaks and unwanted background work.

// EXAMPLE:

useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  return () => {
    clearInterval(timer);
    console.log("Timer Cleared");
  };
}, []);

// Cleanup executes:
// 1. Before the effect runs again (if dependencies change).
// 2. When the component unmounts.

// COMMON CLEANUP TASKS:
// - clearInterval() / clearTimeout()
// - Remove event listeners.
// - Cancel subscriptions.
// - Abort ongoing requests when appropriate.


// 8. PARENT-CHILD LIFECYCLE EXECUTION

// During normal mounting:

// 1. Parent renders.
// 2. Child renders.
// 3. Child effect executes.
// 4. Parent effect executes.

// EXAMPLE:

function Parent() {
  console.log("Parent Render");

  useEffect(() => {
    console.log("Parent Mounted");
  }, []);

  return <Child />;
}

function Child() {
  console.log("Child Render");

  useEffect(() => {
    console.log("Child Mounted");
  }, []);

  return <h1>Hello</h1>;
}

// EXPECTED OUTPUT (Strict Mode disabled):

// Parent Render
// Child Render
// Child Mounted
// Parent Mounted

// IMPORTANT:
// Rendering happens Parent → Child.
// Passive effect setup happens Child → Parent.

// Do not rely on relative cleanup ordering between different components as an application contract.


// 9. WHAT TRIGGERS A RE-RENDER?

// Main triggers:

// 1. State changes.
// 2. Parent renders.
// 3. Consumed Context value changes.

// EXAMPLE:

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <Child name="React" />
    </>
  );
}

function Child({ name }) {
  console.log("Child Rendered");

  return <h1>{name}</h1>;
}

// When count changes:
// Parent re-renders.
// Child normally re-renders too.

// Even though Child's name prop remains unchanged.

// IMPORTANT:
// A component can re-render without actual DOM changes.


// 10. React.memo()

// WHAT?
// React.memo() memoizes a component based on its props.

// WHY?
// Helps skip unnecessary child renders when props
// remain unchanged.

// EXAMPLE:

const Child = React.memo(function Child({ name }) {
  console.log("Child Rendered");

  return <h1>{name}</h1>;
});

// Parent re-renders:
// - React compares previous and next props.
// - If props are unchanged, Child can skip rendering.
// - If props change, Child normally re-renders.

// IMPORTANT:
// React.memo uses shallow comparison by default.
// Objects and functions are compared by reference.
// Own state and consumed Context changes can still
// trigger a component re-render.

// 11. React.memo vs useMemo vs useCallback

// React.memo():
// Memoizes component rendering based on props.

const MemoChild = React.memo(Child);

// useMemo():
// Memoizes a calculated value.

const result = useMemo(() => {
  return expensiveCalculation(count);
}, [count]);

// useCallback():
// Memoizes a function reference.

const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);

// REMEMBER:
// React.memo     → Component
// useMemo        → Value
// useCallback    → Function

// 12. STATE UPDATES AND AUTOMATIC BATCHING

// WHAT?
// Batching groups multiple state updates to reduce renders.

// React 18+ supports automatic batching in:
// - Event handlers.
// - Promises.
// - setTimeout.
// - Native event handlers.

// EXAMPLE:

function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  function handleClick() {
    setCount(1);
    setName("Altaf");
  }

  return (
    <button onClick={handleClick}>
      Update
    </button>
  );
}

// Both updates are generally batched into one render rather than causing separate renders.

// 13. STATE SNAPSHOT VS FUNCTIONAL UPDATES

// PROBLEM:

function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}

// If count starts at 0:
// All three calls use the same state snapshot (0).
// Final result = 1.
//
// SOLUTION:

function handleClick() {
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
  setCount(prev => prev + 1);
}

// React processes updater functions in queue order:

// 0 → 1 → 2 → 3

// Final result = 3.

// IMPORTANT:
// setCount(count + 1) uses current state snapshot.
// setCount(prev => prev + 1) uses previous queued state.

// 14. MIXED STATE UPDATE QUEUE

// EXAMPLE:

// Initial count = 0

setCount(count + 5);
setCount(prev => prev + 2);
setCount(prev => prev + 3);

// UPDATE QUEUE:

// First: Replace state with 5.
// Second: 5 + 2 = 7.
// Third: 7 + 3 = 10.

// FINAL COUNT = 10.

// IMPORTANT:
// Value updates replace the queued state.
// Functional updates calculate from previous queued state.

// 15. RENDERING VS RECONCILIATION VS COMMITTING

// RENDERING:
// React calls the component to calculate its next UI.

// RECONCILIATION:
// React compares the previous and next UI representations to determine necessary changes.

// COMMITTING:
// React applies necessary changes to the actual DOM.

// IMPORTANT:
// Rendering does not mean the browser DOM must change.
// React may calculate the same output and commit no DOM changes.

// 16. Object.is() AND STATE COMPARISON

// React uses Object.is() to compare state values when deciding whether an update can be skipped.

// EXAMPLE:

const [count, setCount] = useState(5);

setCount(5);

// Old state = 5
// New state = 5
// Object.is(5, 5) = true.

// React can skip the update.
// React may still call the component before
// determining that it can bail out.

// DIFFERENT VALUE:

setCount(10);

// Object.is(5, 10) = false.
// React schedules an update.

// IMPORTANT:
// Object.is() compares values and object references.
// For objects, two separate objects with identical properties are still different references.

// 17. REACT STRICT MODE

// WHAT?
// StrictMode is a development tool that helps detect potential problems in React applications.

// EXAMPLE:

import { StrictMode } from "react";

root.render(
  <StrictMode>
    <App />
  </StrictMode>
);

// STRICT MODE HELPS DETECT:
// - Impure rendering.
// - Missing effect cleanup.
// - Deprecated API usage.

// In development, Strict Mode performs extra checks:
// - Calls component render functions an extra time.
// - Runs an extra Effect setup → cleanup → setup cycle.

// EXAMPLE:

useEffect(() => {
  console.log("Effect");

  return () => {
    console.log("Cleanup");
  };
}, []);

// SIMPLIFIED DEVELOPMENT OUTPUT:

// Effect
// Cleanup
// Effect

// Component rendering is also checked separately.

// IMPORTANT:
// - These extra checks are development-only.
// - They do not happen in production.
// - Strict Mode does not mean React is rendering incorrectly.


// 18. STRICT MODE VS React.memo()

// STRICT MODE:
// Helps identify potential problems during development.
// Performs additional checks.

// React.memo():
// Helps skip unnecessary component renders when props remain unchanged.

// They serve completely different purposes.

// 19. IMPORTANT INTERVIEW QUESTIONS

// Q1. What triggers a React component re-render?
// State updates, parent rendering and consumed Context changes.

// Q2. Does every re-render update the DOM?
// No. React may calculate the same UI and commit no DOM changes.

// Q3. Why use React.memo()?
// To skip unnecessary rendering when props remain unchanged.

// Q4. Can React.memo prevent own state updates?
// No. Own state and Context changes can still trigger renders.

// Q5. Why use functional state updates?
// To calculate the next state using the previous queued state.

// Q6. What is batching?
// Grouping state updates to reduce unnecessary renders.

// Q7. What is reconciliation?
// Determining the necessary UI changes between renders.

// Q8. Why use cleanup functions?
// To release resources and prevent unwanted background work.

// Q9. What is Strict Mode?
// A development tool that helps identify potential problems.

// Q10. Does componentDidUpdate run during initial mounting?
// No. It runs after subsequent updates.

// Q11. Can Hooks be used in class components?
// No. Hooks are for function components and custom Hooks.

// Q12. What is the difference between useMemo and useCallback?
// useMemo memoizes values.
// useCallback memoizes function references.

// WHAT: Mounting creates and inserts the component into the DOM,
updating re-renders on state/prop/parent changes,
and unmounting cleans up and removes it from the DOM.

// WHY: Knowing when each phase runs prevents stale closures, infinite re-render loops,
and memory leaks from uncleaned timers or subscriptions.
// HOW: Use useEffect(..., []) for mount setup/unmount cleanup,
useEffect(..., [deps]) for update synchronization, and return a cleanup function to tear down resources.
*/

/*
          MERN EXPERIENCED DEVELOPER – DAY 11
       REACT PROPS, STATE, RENDERING & OPTIMISATION

1. PROPS IN REACT

// WHAT:
// Props (properties) pass data from parent to child components.

// WHY:
// Allow components to communicate and reuse data.

// HOW:
// Parent passes values as attributes.
// Child receives them through props.

// EXAMPLE:

function Parent() {
  return <Child name="Altaf" age={30} />;
}

function Child(props) {
  return (
    <h1>
      {props.name} - {props.age}
    </h1>
  );
}

// OUTPUT:
// Altaf - 30

// DESTRUCTURING PROPS:

function Child({ name, age }) {
  return <h1>{name} - {age}</h1>;
}

// props.name and { name } access the same property.
// Destructuring is shorter and cleaner.

// IMPORTANT:
// 1. Props are read-only from the child's perspective.
// 2. Parent can pass updated props.
// 3. Functions, objects, arrays and values can be passed.
// 4. Child can communicate with parent using callback props.

// PASSING FUNCTION AS PROP:

function Parent() {
  const [count, setCount] = useState(0);

  function updateCount() {
    setCount(prev => prev + 1);
  }

  return <Child onUpdate={updateCount} />;
}

function Child({ onUpdate }) {
  return <button onClick={onUpdate}>Update</button>;
}

// Child calls parent's function.
// Parent updates its own state.
// Child does not directly modify parent state.

/*

2. STATE IN REACT

// WHAT:
// State is data managed inside a component.
// State can change over time.

// WHY:
// To manage dynamic data and update the UI.

// HOW:
// useState() creates state and provides a setter function.

// EXAMPLE:

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>{count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>
    </>
  );
}

// count = current state value.
// setCount = function used to request state update.
// 0 = initial state.

// IMPORTANT:
// 1. Never directly mutate state.
// 2. Use setter functions to update state.
// 3. State updates schedule rendering.
// 4. State belongs to a component instance.
// 5. React uses Object.is() to compare state values.

// DIRECT MUTATION (WRONG):

// count = count + 1;

// This does not notify React about a state update.

// CORRECT:

// setCount(count + 1);

/*

3. PROPS VS STATE

// PROPS:
// - Passed from parent to child.
// - Read-only for receiving component.
// - Used for communication.
// - Can receive updated values from parent.

// STATE:
// - Managed inside a component.
// - Updated through setter functions.
// - Used for dynamic component data.

// EXAMPLE:

function Parent() {
  const [name, setName] = useState("Altaf");

  return <Child username={name} />;
}

function Child({ username }) {
  return <h1>{username}</h1>;
}

// name = Parent's state.
// username = Child's prop.

// When Parent updates name, Child receives new props.

// LIFTING STATE UP:
// Moving shared state to the closest common parent.
// Allows sibling components to share and coordinate data.

/*
4. STATE UPDATES AND BATCHING

// WHAT:
// Batching groups multiple state updates together.

// WHY:
// Reduces unnecessary rendering work.

// VALUE-BASED UPDATES:

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}

// EXPECTED FINAL COUNT: 1

// WHY:
// All three calls use the same count value
// captured from the current render.

// FUNCTIONAL STATE UPDATES:

function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
    setCount(prev => prev + 1);
  }

  return <button onClick={handleClick}>{count}</button>;
}

// FINAL COUNT: 3

// WHY:
// Each updater receives the previous queued state value.

// DIFFERENCE:

// setCount(count + 1)
// Uses the state value from the current render.

// setCount(prev => prev + 1)
// Uses the previous queued state value.

// WHEN TO USE FUNCTIONAL UPDATES:
// 1. Next state depends on previous state.
// 2. Multiple updates happen together.
// 3. Avoiding stale state in callbacks.

// AUTOMATIC BATCHING:
// React 18 introduced automatic batching with createRoot().
// Updates inside React events, promises, timeouts and native event handlers can be batched.

/*

5. WHY COMPONENTS RE-RENDER

// Common reasons:
// 1. Component's own state changes.
// 2. Parent component re-renders.
// 3. Consumed Context value changes.
// 4. External store subscription reports an update.

// EXAMPLE:

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Update Parent
      </button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h1>Child Component</h1>;
}

// When Parent re-renders, Child normally re-renders too.
// This happens even though Child receives no props.

// REACT.MEMO:

const Child = React.memo(function Child() {
  console.log("Child rendered");

  return <h1>Child Component</h1>;
});

// React.memo can skip rendering when props are unchanged.
// It uses shallow comparison of props.

// IMPORTANT:
// React.memo does not prevent re-renders caused by:
// 1. Child's own state updates.
// 2. Consumed Context value changes.
// 3. Other relevant external store updates.

// React.memo is an optimisation, not a guarantee.

/*
6. RECONCILIATION

// WHAT:
// Reconciliation is the process of comparing previous and new element trees to determine necessary UI changes.

// WHY:
// To update the UI without unnecessarily recreating the entire DOM.

// EXAMPLE 1: DIFFERENT ELEMENT TYPES

// PREVIOUS:
<div>Hello</div>

// NEW:
<span>Hello</span>

// React replaces the old div with a new span.

// EXAMPLE 2: SAME ELEMENT TYPE

// PREVIOUS:
<h1>Hello</h1>

// NEW:
<h1>Welcome</h1>

// React can preserve the existing h1 DOM element and update its text.

// EXAMPLE 3: DIFFERENT COMPONENT TYPES

// PREVIOUS:
<Profile />

// NEW:
<Dashboard />

// At the same position, React treats these as
// different component identities.
// Old component unmounts.
// New component mounts.
// Previous component state is reset.

// THREE IMPORTANT TERMS:

// RENDERING:
// Calls components to calculate their output.

// RECONCILIATION:
// Compares previous and new element trees.

// COMMIT:
// Applies necessary changes to the actual DOM.

// IMPORTANT:
// Rendering does not always mean DOM updates.
// React can render and determine that no DOM change is necessary.

/*

7. VIRTUAL DOM VS REAL DOM

// REAL DOM:
// Browser's representation of an HTML document.
// Actual DOM nodes displayed by the browser.
// Can be manipulated using JavaScript.

// EXAMPLE:

document.getElementById("title").innerText = "Hello";

// VIRTUAL DOM:
// Common term for React's in-memory representation
// of UI elements.

// EXAMPLE:

function App() {
  return <h1>Hello World</h1>;
}

// React creates an element description representing the requested UI.

// DIFFERENCE:

// VIRTUAL DOM:
// - In-memory UI representation.
// - Managed by React.
// - Used during rendering and reconciliation.

// REAL DOM:
// - Actual browser DOM.
// - Displays the UI.
// - Updated during commit.

// IMPORTANT:
// Virtual DOM is not automatically faster than direct DOM manipulation.
// React provides declarative UI management and
// determines necessary DOM updates.

/*
8. REACT FIBER

// WHAT:
// Fiber is React's internal reconciliation architecture.
// Introduced in React 16.

// WHY:
// Older rendering architecture made long rendering work
// difficult to interrupt.

// Fiber provides:
// 1. Scheduling rendering work.
// 2. Prioritising updates.
// 3. Pausing and resuming rendering.
// 4. Supporting concurrent rendering.

// WHAT IS A FIBER NODE?
// An internal JavaScript object representing a unit of work associated with a React element or component.

// It stores information such as:
// - Component type.
// - Props and state.
// - Parent, child and sibling relationships.
// - Pending work.

// TWO IMPORTANT PHASES:

// RENDER PHASE:
// - Calculates UI changes.
// - Builds work-in-progress Fiber tree.
// - Can be interrupted or restarted.
// - Does not apply DOM changes.

// COMMIT PHASE:
// - Applies necessary DOM changes.
// - Runs relevant commit operations.
// - Cannot be interrupted midway.

// FIBER VS VIRTUAL DOM:

// Virtual DOM = Describes the UI.
// Fiber = Manages rendering and reconciliation work.

// IMPORTANT:
// Fiber is not another name for Virtual DOM.

/*
9. KEYS IN REACT

// WHAT:
// Keys help React identify list elements.

// WHY:
// To track which items are added, removed or changed.

// EXAMPLE:

function Users() {
  const users = [
    { id: 1, name: "Altaf" },
    { id: 2, name: "Ahmed" },
    { id: 3, name: "John" }
  ];

  return (
    <>
      {users.map(user => (
        <h1 key={user.id}>{user.name}</h1>
      ))}
    </>
  );
}

// IMPORTANT:
// 1. Keys should be unique among siblings.
// 2. Prefer stable database IDs.
// 3. Keys are not passed as normal props.
// 4. Keys help React maintain element identity.

// INDEX AS KEY:

users.map((user, index) => (
  <h1 key={index}>{user.name}</h1>
));

// WHY CAN IT CAUSE PROBLEMS?
// When items are inserted, deleted or reordered,
// React may associate existing component state with the wrong item.

// Index keys are acceptable for static lists that never change order or length.

// CHANGING A KEY:
// React treats it as a different component identity.
// Old component unmounts.
// New component mounts.
// Previous state is reset.

/*
10. REACT RENDERING OPTIMISATION

// A. REACT.MEMO
// Memoises component rendering.
// Can skip rendering when props are unchanged.

// EXAMPLE:

const Child = React.memo(function Child({ name }) {
  console.log("Child rendered");

  return <h1>{name}</h1>;
});

// Useful when child rendering is expensive or when avoiding unnecessary renders matters.


// B. USEMEMO
// Memoises a calculated value.
// Recalculates when dependencies change.

// EXAMPLE:

const filteredUsers = useMemo(() => {
  return users.filter(user => user.active);
}, [users]);

// WHY:
// Avoids repeating expensive calculations when dependencies have not changed.

// IMPORTANT:
// useMemo is a performance optimisation.
// Do not use it for every calculation.


// C. USECALLBACK
// Memoises a function reference.
// Returns the same function between renders while dependencies remain unchanged.

// EXAMPLE:

const handleClick = useCallback(() => {
  console.log("Clicked");
}, []);

// WHY:
// Useful when passing callbacks to memoised children or when stable function identity is required.


// D. REACT.LAZY
// Loads a component on demand using dynamic import.

// EXAMPLE:

const Dashboard = React.lazy(
  () => import("./Dashboard")
);

// E. SUSPENSE
// Displays fallback UI while lazy component loads.

// EXAMPLE:

<Suspense fallback={<p>Loading...</p>}>
  <Dashboard />
</Suspense>


// F. CODE SPLITTING
// Divides JavaScript into smaller bundles.
// Allows code to load when needed.
// Reduces initial JavaScript loading cost.

// G. PAGINATION
// Displays records in smaller batches.
// Avoids loading and displaying thousands of records simultaneously.

// H. VIRTUALISATION
// Renders only visible list items.
// Useful for very large lists.

// I. DEBOUNCING
// Delays execution until the user stops triggering an event for a specified time.
// Useful for search inputs and API requests.

// OPTIMISATION COMPARISON:

// React.memo = Component rendering optimisation.
// useMemo = Calculated value memoisation.
// useCallback = Function reference memoisation.
// React.lazy = Component lazy loading.
// Code splitting = Dividing JavaScript into bundles.
// Pagination = Loading records in smaller batches.
// Virtualisation = Rendering visible list items only.
// Debouncing = Reducing frequent function execution.

/*
11. PRACTICAL INTERVIEW DEBUGGING

// QUESTION 1: WHY DOES REACT.MEMO FAIL HERE?

const Child = React.memo(({ user }) => {
  return <h1>{user.name}</h1>;
});

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child user={{ name: "Altaf" }} />
    </>
  );
}

// ANSWER:
// Parent creates a new object on every render.
// New object has a different reference.
// React.memo shallow comparison detects changed props.
// Child re-renders.

// SOLUTION:

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => {
    return { name: "Altaf" };
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        {count}
      </button>

      <Child user={user} />
    </>
  );
}

// Now user reference remains stable.
// React.memo can skip Child's unnecessary render.

// QUESTION 2: WHY DOES THIS INCREASE COUNT BY ONLY 1?

setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// ANSWER:
// All updates use the same current render state.

// SOLUTION:

setCount(prev => prev + 1);
setCount(prev => prev + 1);
setCount(prev => prev + 1);

// Final increase = 3.

// QUESTION 3: WHY CAN INDEX KEYS CAUSE PROBLEMS?

// ANSWER:
// After deleting an item, indexes shift.
// React can associate existing component state
// with the wrong list item.

// SOLUTION:
// Use stable unique IDs.

/*

12. IMPORTANT INTERVIEW QUICK REVISION

// Props:
// Pass data from parent to child.

// State:
// Data managed inside a component.

// Lifting state up:
// Moving shared state to the closest common parent.

// Batching:
// Grouping state updates to reduce rendering work.

// Functional update:
// Uses previous queued state.

// Re-render:
// Recalculates component output.

// React.memo:
// Can skip rendering when props are unchanged.

// Reconciliation:
// Compares previous and new element trees.

// Virtual DOM:
// In-memory representation of UI elements.

// Real DOM:
// Actual browser DOM.

// Fiber:
// React's internal rendering and reconciliation architecture.

// Render phase:
// Calculates changes and builds work-in-progress tree.

// Commit phase:
// Applies necessary DOM changes.

// Keys:
// Help React identify list elements.

// useMemo:
// Caches calculated values.

// useCallback:
// Caches function references.

// React.lazy:
// Loads components on demand.

// Code splitting:
// Divides JavaScript into smaller bundles.

// Pagination:
// Displays records in smaller batches.

// Virtualisation:
// Renders only visible items.

// Debouncing:
// Delays execution until triggering activity stops.

*/
