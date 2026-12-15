//  REACT STATE AND HOOKS

// 1. WHAT IS STATE?

// State is data that React remembers.
// State is used when data can change during application use.
// When state changes, React re-renders the component and updates the UI where necessary.

// Examples:
// - Counter: 0, 1, 2, 3
// - Login: true / false
// - Username: Altaf / Rahul
// - Dark mode: ON / OFF
// - Cart: Products added or removed
// - Form: Name, email, password

// WHY DO WE NEED STATE?
// Normal JavaScript variables do not automatically trigger React re-renders when their values change.
// State tells React that the component's data has changed.

// IMPORTANT:
// State is not required for every variable.
// Use normal variables for temporary calculations.
// Use state for changing data that affects the UI.

// 2. WHAT IS useState?

// useState is a React Hook.

// A Hook is a special React function that lets functional components use React features.
// useState allows us to create and update state.

// IMPORT:
import React, { useState } from 'react';

// SYNTAX:
const [state, setState] = useState(initialValue);

// state       = Current state value.
// setState    = Function to update state.
// initialValue = Starting value.

// EXAMPLE:
const [fruit, setFruit] = useState("apple");

// fruit = "apple"
// setFruit = Function that updates fruit.

// UPDATE:
setFruit("banana");

// React receives the new value and schedules a re-render.

// NEVER UPDATE STATE DIRECTLY:

// WRONG:
fruit = "banana";

// RIGHT:
setFruit("banana");

// 3. FRUIT TOGGLE EXAMPLE*/

import React, { useState } from 'react';

function FruitToggle() {

  // Create state with initial value apple.
  const [fruit, setFruit] = useState("apple");

  // Function to toggle between apple and banana.
  const handleFruit = () => {

    if (fruit === "apple") {
      setFruit("banana");
    } else {
      setFruit("apple");
    }

  };

  return (
    <div>

      {/* Display current state */}
      <p>{fruit}</p>

      {/* Execute function on click */}
      <button onClick={handleFruit}>
        Change Fruit
      </button>

    </div>
  );
}

export default FruitToggle;

/*
HOW IT WORKS:
Initial render: apple.
First click: banana.
Second click: apple.
Third click: banana.

React updates the UI whenever fruit changes. 

4. TOGGLE USING ! (NOT OPERATOR)
\*
! means NOT.
!true  = false
!false = true  */

// Useful for:
// - ON / OFF
// - Show / Hide
// - Dark / Light
// - Login / Logout

function Toggle() {

  const [isOn, setIsOn] = useState(false);

  const handleToggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>

      <h1>{isOn ? "ON" : "OFF"}</h1>

      <button onClick={handleToggle}>
        Toggle
      </button>

    </div>
  );
}

/*
5. TERNARY OPERATOR

Ternary is a short alternative to if-else.
SYNTAX:
condition ? valueIfTrue : valueIfFalse;

EXAMPLE:
let age = 20;
let result = age >= 18 ? "Adult" : "Minor";

If condition is true  = Adult.
If condition is false = Minor.

IN REACT:
{isLoggedIn ? "Welcome" : "Please Login"}

MULTIPLE CONDITIONS (NESTED TERNARY):

{marks >= 90
  ? "Excellent"
  : marks >= 60
    ? "First Division"
    : marks >= 40
      ? "Pass"
      : "Fail"
}

Conditions are checked from top to bottom.
Use nested ternary for a few simple conditions.
Use if-else or other approaches for complicated logic.

6. MULTIPLE STATES IN ONE COMPONENT

YES! A component can have multiple states.
Each useState creates an independent state variable.

// EXAMPLE:*/

function MultipleStates() {

  const [name, setName] = useState("Altaf");

  const [count, setCount] = useState(0);

  const [fruit, setFruit] = useState("apple");

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>

      <h2>{name}</h2>
      <button onClick={() => setName("Rahul")}>Change Name</button>

      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)}>Increase</button>

      <h2>{fruit}</h2>
      <button onClick={() => setFruit("banana")}>Change Fruit</button>

      <h2>{isLoggedIn ? "Logged In" : "Logged Out"}</h2>
      <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle Login</button>

    </div>
  );
}

/*
Each state has its own setter.
Updating one state does not automatically change the others. All states belong to the MultipleStates component.

7. STATE IN DIFFERENT COMPONENTS

Every component can have its own state.

Example:

App
 |
 |---- Fruit component (fruit state)
 |
 |---- Counter component (count state)

Fruit and Counter manage their own independent states.

If you render two separate instances of Fruit,each instance normally has its own state.

A child component cannot directly access another component's state.

8. LIFTING STATE UP (SHARED STATE)

PROBLEM:
Suppose Profile and Welcome both need username.

Instead of creating separate username states, create one state in their common parent.
This is called LIFTING STATE UP.

DATA FLOW:
App (owns username state)
 |
 |---- Profile (receives username and setter)
 |
 |---- Welcome (receives username)

// EXAMPLE:*/
function App() {

  const [username, setUsername] = useState("Altaf");

  return (
    <div>

      <Profile
        username={username}
        setUsername={setUsername}
      />

      <Welcome username={username} />

    </div>
  );
}

function Profile({ username, setUsername }) {

  return (
    <div>

      <h2>Profile: {username}</h2>

      <button onClick={() => setUsername("Rahul")}>
        Change Username
      </button>

    </div>
  );
}

function Welcome({ username }) {

  return <h2>Welcome {username}</h2>;
}

/*
// App owns the state.
// App passes data through props.
// Profile updates the parent's state using the setter.
// Welcome receives the updated username.

// IMPORTANT:
// Props = Data passed from parent to child.
// State = Data managed by a component.
// Lifting State Up = Moving shared state to a common parent.

9. UPDATING STATE USING PREVIOUS STATE

// BASIC UPDATE:
setCount(count + 1);

// FUNCTIONAL UPDATE:
setCount((previousCount) => previousCount + 1);

// WHY USE FUNCTIONAL UPDATE?
// Sometimes the next state depends on the previous state.
// Functional updates ensure React uses the latest previous state value.

// EXAMPLE:
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);

// If count was 0, the result becomes 3.

// IMPORTANT:
// Prefer functional updates when the next value depends on the previous value.

10. OBJECT STATE

// State can store objects.

// EXAMPLE:
const [user, setUser] = useState({
  name: "Altaf",
  age: 30,
  city: "Mumbai"
});

// UPDATE ONE PROPERTY:
setUser({
  ...user,
  city: "Delhi"
});
// ...user copies existing properties.
// city: "Delhi" updates the city.

// IMPORTANT:
// React does not automatically merge object state.

// WRONG:
setUser({ city: "Delhi" });

// This replaces the entire object.

// RIGHT:
setUser({
  ...user,
  city: "Delhi"
});

// For updates based on previous state:
setUser((prev) => ({
  ...prev,
  city: "Delhi"
}));

11. ARRAY STATE

// Arrays can also be stored in state.

// EXAMPLE:
const [items, setItems] = useState(["Milk", "Bread"]);

// ADD ITEM:
setItems([...items, "Eggs"]);

// REMOVE ITEM:
setItems(items.filter((item) => item !== "Milk"));

// UPDATE ITEM:
setItems(items.map((item) =>
  item === "Bread" ? "Brown Bread" : item
));

// IMPORTANT:
// Do not directly modify state arrays.

// WRONG:
// items.push("Eggs");

// RIGHT:
// setItems([...items, "Eggs"]);

// Create a new array instead of modifying the old one.

12. IMPORTANT useState RULES

// 1. Call Hooks inside React function components or custom Hooks.
// 2. Always call Hooks at the top level.
// 3. Never call Hooks inside if-else conditions.
// 4. Never call Hooks inside loops.
// 5. Never call Hooks inside nested functions.
// 6. Never directly modify state.
// 7. Use setter functions to update state.
// 8. State updates trigger re-renders.
// 9. State updates may be batched by React.
// 10. State is preserved between renders while the component remains at the same position with the same identity.
// 11. Each component instance has its own state.
// 12. Hooks must be called in the same order on every render.


13. WHAT HAPPENS WHEN STATE CHANGES?

// STEP 1:
// User clicks a button.

// STEP 2:
// Event handler executes.

// STEP 3:
// State setter is called.

// STEP 4:
// React schedules an update.

// STEP 5:
// React renders the component again.

// STEP 6:
// React updates the necessary DOM changes.

// IMPORTANT:
// Re-render does not mean the entire page reloads.

14. REACT HOOKS
// Hooks are special React functions.
// Hooks allow functions to have access to state and other React features without using classes.
// They let functional components use React features.

// IMPORTANT HOOKS:

// useState:
// Stores changing data.
// Example: Counter, login, forms.

// useEffect:
// Performs side effects.
// Example: API requests, subscriptions,
// timers and synchronising with external systems.

// useRef:
// Stores a mutable value without triggering
// a re-render when changed.
// Also used to access DOM elements.

// useContext:
// Shares data between components
// without passing props through every level.

// useMemo:
// Caches the result of a calculation
// between renders.

// useCallback:
// Caches a function definition between renders.

// useReducer:
// Manages state using a reducer function.
// Useful for complex state update logic.

// useId:
// Generates unique IDs for accessibility.

// useTransition:
// Marks certain UI updates as non-urgent.

// useDeferredValue:
// Defers updating a value to keep the UI responsive.



15. useState vs useRef

// useState:
// Stores data.
// Updating it triggers a re-render.

// useRef:
// Stores a mutable value.
// Updating it does not trigger a re-render.

// USE STATE:
// Counter displayed on screen.

// USE REF:
// Accessing an input element.
// Storing a timer ID.

16. useState vs useReducer

// useState:
// Best for simple state management.

// Example:
// const [count, setCount] = useState(0);

// useReducer:
// Best when state updates involve multiple actions or complex logic.

// Example:
// Shopping cart with ADD, REMOVE and UPDATE actions.

17. STATE VS PROPS
// STATE:
// Data managed inside a component.
// Can be updated using its setter.
// Updating state triggers a re-render.

// PROPS:
// Data passed from parent to child.
// Child should not directly modify props.
// Props are read-only.

// EXAMPLE:
// Parent:
// <Child name="Altaf" />

// Child:
// function Child({ name }) {
//   return <h1>{name}</h1>;
// }

18. WHEN SHOULD YOU USE STATE?

// USE STATE WHEN:

// 1. Counter value changes.
// 2. User logs in or logs out.
// 3. User enters form information.
// 4. Password visibility changes.
// 5. Shopping cart changes.
// 6. Dropdown opens or closes.
// 7. API data needs to be displayed.
// 8. Dark mode changes.
// 9. Search input changes.

// DON'T USE STATE WHEN:

// 1. Value is a fixed constant.
// 2. Value is only used for a temporary calculation.
// 3. Value can be calculated directly from existing props or state without needing separate storage.
// Avoid unnecessary state.

// BATCH STATE UPDATES

// WHAT?
// React groups multiple state updates together and performs fewer re-renders instead of re-rendering after every update.

// EXAMPLE:

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function updateData() {
    setCount(10);
    setName("Alex");

    // React batches both updates and normally renders once.
  }

  return <button onClick={updateData}>Update</button>;
}

// AUTOMATIC BATCHING:
// React 18+ automatically batches updates in:
// 1. React event handlers.
// 2. setTimeout.
// 3. Promises.
// 4. Native event handlers.

// IMPORTANT: MULTIPLE UPDATES TO SAME STATE

// WRONG:
setCount(count + 1);
setCount(count + 1);
setCount(count + 1);

// Result: Only increases by 1.

// WHY?
// All three use the same old count value.

// CORRECT:
setCount(prev => prev + 1);
setCount(prev => prev + 1);
setCount(prev => prev + 1);

// Result: Increases by 3.

// WHY?
// Each updater receives the latest queued state.

// REMEMBER:
// Batching = Groups updates to reduce re-renders.
// Functional updater = Safely calculates state from previous state.

// WHY setState({}) CAN CAUSE A RE-RENDER
// In useState, React compares the new state with the old state using Object.is().

// EXAMPLE:
const [user, setUser] = useState({});

setUser({});

// WHY RE-RENDER?
// {} creates a NEW object in memory.
// Old object and new object have different references.
// Object.is(oldObject, newObject) returns false.
// Therefore, React schedules a re-render.

// IMPORTANT:

setUser(prev => prev);

// Returns the SAME object reference.
// Object.is(oldState, newState) returns true.
// React can skip the re-render.

// REMEMBER:
// Same values do not mean same object reference.
// React compares references, not object contents.
// This applies to objects and arrays stored in useState.

// WHY REACT STATE PRINTS THE OLD VALUE AFTER setState()

// WHAT?
// React state is a snapshot of the current render.
// Calling setState() does NOT immediately change the state variable inside the currently running function.

// EXAMPLE:

function Counter() {
  const [count, setCount] = useState(0);

  function updateCount() {
    setCount(5);

    console.log(count); // 0 (OLD VALUE)
  }

  return <button onClick={updateCount}>Update</button>;
}

// WHY?
// 1. count belongs to the current render (value = 0).
// 2. setCount(5) requests a state update.
// 3. React schedules a re-render.
// 4. React updates the state for the next render.
// 5. The next render gets count = 5.

// IMPORTANT:
// State is NOT updated immediately inside the current function.
// React schedules updates and may batch multiple updates.
// It is not simply a matter of React taking time to reassign.

// HOW TO SEE THE UPDATED VALUE?

useEffect(() => {
  console.log(count);
}, [count]);

// useEffect runs after React commits the updated render. It logs the updated count when count changes.

// FUNCTIONAL UPDATE:

setCount(prev => prev + 1);

// Uses the previous state to calculate the next state. Useful when the new state depends on the previous state.

// REMEMBER:
// setState() = Requests an update.
// Current state variable = Remains unchanged in that render.
// Next render = Receives the updated state.
