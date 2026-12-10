import React from "react";
/*
  PURE vs. IMPURE COMPONENTS IN REACT (COMPLETE GUIDE)
Think of a React component like a math formula:
  input (props / state) ---> output (JSX / UI)

1. PURE COMPONENT (Good & Predictable)
A component is PURE if it follows 2 simple rules:
  1. Same input (props) ALWAYS gives the exact same output (UI).
  2. It minds its own business — it does NOT change any variables or objects that existed outside of it.
*/
// PURE: Passing name="Sam" will ALWAYS render "Hello, Sam!"
function PureGreeting({ name }) {
  return <h1>Hello, {name}!</h1>;
}
/*
2. IMPURE COMPONENT (Risky & Unpredictable)
A component is IMPURE if it breaks either rule:
  1. Same input can give DIFFERENT outputs each time(e.g., using Math.random() or Date.now() directly).
  2. It changes a variable outside of itself while rendering.
*/

// IMPURE EXAMPLE 1: Modifies an outside variable during render
let guestCount = 0;

function ImpureGuest() {
  // BAD: Rendering this twice gives two different numbers!
  guestCount = guestCount + 1;
  return <p>Guest #{guestCount}</p>;
}

// IMPURE EXAMPLE 2: Different output for the same input
function ImpureRandom() {
  // BAD: Returns a different UI every time it renders.
  return <p>Lucky number: {Math.random()}</p>;
}
/*
3. MUTATING PROPS OR STATE IS ALSO IMPURE (Common Trap)
Even without touching a global variable, directly changing a prop or state object/array makes a component IMPURE.
*/

// IMPURE: Directly mutates the original array from parent
function ImpureList({ items }) {
  items.push("Extra"); // BAD
  return <p>{items.join(", ")}</p>;
}

// PURE: Copies the array first, leaving the original untouched
function PureList({ items }) {
  const updatedItems = [...items, "Extra"]; // GOOD
  return <p>{updatedItems.join(", ")}</p>;
}

/*
4. LOCAL MUTATION IS TOTALLY FINE (Still Pure!)
Changing something you just created INSIDE the component during the same render is 100% PURE, because nothing outside the component knows about it.
*/

function PureLocalMutation({ count }) {
  const cups = []; // Created freshly inside this render
  for (let i = 1; i <= count; i++) {
    cups.push(<li key={i}>Cup #{i}</li>); // GOOD: safe local mutation
  }
  return <ul>{cups}</ul>;
}

/*
5. HOW TO FIX IMPURE COMPONENTS (Side Effects)
- Keep changing values in React state (useState) or pass them as props.
- Put "side effects" (API calls, timers, DOM changes, modifying external data) inside event handlers (like onClick) or useEffect —
  NEVER directly inside the render body.

6. HOW REACT CATCHES IMPURITY (StrictMode)
In development mode, <React.StrictMode> intentionally calls your component function TWICE:
  - Pure component   -> Runs twice, looks identical.
  - Impure component -> Runs twice, bugs appear immediately
                        (e.g., Guest #2, Guest #4 instead of #1, #2).

7. WHY DOES REACT CARE SO MUCH?
When components are pure, React can:
  - Skip re-rendering if props haven't changed (faster app).
  - Safely pause, cancel, or restart rendering if the user
    clicks something else mid-render.
  - Render components reliably on a server (SSR).

8. BONUS: Concept vs. React.PureComponent / React.memo
People (and interviews!) often mix these two up:

  1. Pure Component (Concept):
     A component that follows the 2 purity rules above.

  2. React.PureComponent (Class) & React.memo (Function):
     Performance tools that tell React:
     "Only re-render this component if its props actually changed."
     (They do a "shallow comparison" — checking top-level values only.)
*/

// Modern Function version: skips re-render if `name` is the same
const MemoizedGreeting = React.memo(function Greeting({ name }) {
  return <h1>Hello, {name}!</h1>;
});

// Older Class version: same idea as React.memo, for class components
class OldPureGreeting extends React.PureComponent {
  render() {
    return <h1>Hello, {this.props.name}!</h1>;
  }
}
/*
  COMPLETE CHEAT SHEET
  Pure   = Predictable, safe, easy to test (React loves this).
  Impure = Unpredictable, causes hard-to-find bugs.

  DO:
    - Derive UI strictly from props and state.
    - Copy arrays/objects before modifying them ([...arr], {...obj}).
    - Mutate locally created variables inside render if needed.
    - Put side effects in event handlers (onClick) or useEffect.

  DON'T:
    - Modify outside variables during render.
    - Mutate props or state directly (push, splice, sort directly).
    - Rely on Math.random() or Date.now() directly in render
      when consistent output is expected.
*/
