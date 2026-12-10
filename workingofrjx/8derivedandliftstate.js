import React, {useState,useEffect,useMemo,useCallback} from "react";

/*
1. DERIVED STATE

// Derived state = A value calculated from existing state or props.

// Example:
// We have product prices: 100, 200, 300.
// Total = 600.

// We DON'T need another useState to store 600.We can calculate it directly.

// BAD APPROACH:
*/

function BadCart({ items }) {
  const [total, setTotal] = useState(0);

  // First render shows old total.
  // useEffect calculates the new total.
  // setTotal causes another render.
  // Unnecessary extra render!

  useEffect(() => {
    const sum = items.reduce((acc, item) => acc + item.price, 0);
    setTotal(sum);
  }, [items]);

  return <p>Total: {total}</p>;
}

/*
// GOOD APPROACH:
*/

function GoodCart({ items }) {
  // Calculate total directly.
  // No extra state and no useEffect needed.

  const total = items.reduce((acc, item) => acc + item.price, 0);

  return <p>Total: {total}</p>;
}

/*
REMEMBER:

// If a value can be calculated from existing state or props,calculate it directly instead of creating another useState.

// Why?
// 1. Less code.
// 2. No duplicate data.
// 3. No unnecessary renders.
// 4. Always gets the latest value.

2. useMemo WITH DERIVED STATE

// What if calculation is very heavy?

// Example: Searching through 10,000 products.

// We can use useMemo to remember the calculated result.

// useMemo recalculates only when its dependencies change.
*/

function ProductList({ items, search }) {

  const filteredItems = useMemo(() => {

    return items.filter(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );

  }, [items, search]);

  return <p>Found {filteredItems.length} products</p>;
}

/*
// REMEMBER:

// Normal calculation:
// Runs during every render.

// useMemo:
// Recalculates only when dependencies change.

// Don't use useMemo for every small calculation.
// Use it when calculation is genuinely expensive.


3. SELECTED OBJECT VS SELECTED ID

// BAD:
// Storing the entire selected object in state.

// If the original items update later,
// the stored object might contain old information.

// GOOD:
// Store only the selected item's ID.
// Find the latest object using that ID.
*/

function ItemViewer({ items }) {

  const [selectedId, setSelectedId] = useState(null);

  // Find the latest item using its ID.
  const selectedItem = items.find(item => item.id === selectedId);

  return (
    <div>

      {items.map(item => (
        <button
          key={item.id}
          onClick={() => setSelectedId(item.id)}
        >
          {item.name}
        </button>
      ))}

      <p>
        Selected: {selectedItem ? selectedItem.name : "None"}
      </p>

    </div>
  );
}

/*
REMEMBER:

// Store ID.
// Calculate the object.

// This prevents stale (outdated) object data.

4. RESETTING CHILD STATE USING KEY

// Suppose a user writes a comment.

// When the user changes, we want to clear the old comment.

// We could use useEffect to reset the state.

// But React provides a simpler solution: KEY.
*/

function CommentBox() {

  const [draft, setDraft] = useState("");

  return (
    <textarea
      value={draft}
      onChange={e => setDraft(e.target.value)}
    />
  );
}

function ProfilePage({ userId }) {

  // When userId changes, key changes.
  // React creates a fresh CommentBox.
  // Its draft state starts again as "".

  return <CommentBox key={userId} />;
}

/*
REMEMBER:

// Changing a component's key makes React treat it
// as a new component.

// Its previous local state is reset.

// Useful for forms, comment boxes and user profiles.

5. LIFTING STATE UP

// Problem:

// Imagine two sibling components:

// SearchBar  -> Changes search text.
// UserList   -> Displays matching users.

// Both need the SAME search value.

// They cannot directly share their local state.

// SOLUTION: LIFTING STATE UP.

// Move shared state into their closest common parent.

// Parent owns state.
// Children receive data through props.
// Children request changes through callback functions.
*/

// CHILD 1: Changes search text.

function SearchBar({ query, onQueryChange }) {

  return (
    <input
      value={query}
      onChange={e => onQueryChange(e.target.value)}
      placeholder="Search users..."
    />
  );
}

// CHILD 2: Displays matching users.

function UserList({ users, query }) {

  // Derived value calculated from props.
  const matchingUsers = users.filter(user =>
    user.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <ul>
      {matchingUsers.map(user => (
        <li key={user}>{user}</li>
      ))}
    </ul>
  );
}

// PARENT: Owns the shared state.

function UserDirectory({ users }) {

  const [query, setQuery] = useState("");

  return (
    <div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
      />

      <UserList
        users={users}
        query={query}
      />

    </div>
  );
}

/*
FLOW:

// 1. Parent creates query state.
// 2. Parent sends query to SearchBar.
// 3. User types something.
// 4. SearchBar calls onQueryChange.
// 5. Parent updates query.
// 6. Updated query goes to UserList.
// 7. UserList displays matching users.

// IMPORTANT:

// State belongs to the parent. Children receive state through props.

// This is called LIFTING STATE UP.

// Single Source of Truth:One component owns the shared data.

6. CONTROLLED VS UNCONTROLLED COMPONENTS

// CONTROLLED COMPONENT:

// Parent controls the input value through props.

// Example:
// <SearchBar query={query} onQueryChange={setQuery} />

// The input doesn't own the query state. Parent controls it.

// UNCONTROLLED COMPONENT:

// Component manages its own value internally.

// Example:
// <input defaultValue="Altaf" />

// Its initial value is provided, but React doesn't control subsequent changes.

// REMEMBER:

// Controlled = Parent controls the value.
// Uncontrolled = DOM manages the value.

7. PROP DRILLING

// Imagine this component structure:

// App
//  |
// Layout
//  |
// Sidebar
//  |
// Menu
//  |
// Button

// App has some data.
// Button needs that data.

// But all middle components must pass the props.

// Passing props through components that don't need them just to reach another component is called PROP DRILLING.

// SOLUTIONS:

// 1. COMPONENT COMPOSITION
// Pass components using the children prop.

// 2. CONTEXT API
// Share data with deeply nested components using useContext.

// 3. STATE MANAGEMENT LIBRARIES
// Redux or Zustand for more complex shared state.

8. PERFORMANCE: LIFT STATE ONLY WHEN NEEDED

// When parent state changes, React normally renders its child components again.

// Imagine:

// App
//  |
//  |--- SearchBar
//  |
//  |--- HeavyChart
//  |
//  |--- ProductList

// If search state is inside App, typing can cause all its children to render again.

// SOLUTION: STATE COLOCATION.

// Keep state as close as possible to the component that actually needs it.

// Don't lift state unnecessarily high.

9. COMPONENT COMPOSITION USING CHILDREN

// Another way to avoid unnecessary re-renders.

// Instead of creating a heavy component inside a frequently updating wrapper, pass it as children.

function SearchWrapper({ children }) {

  const [query, setQuery] = useState("");

  return (
    <div>

      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      {children}

    </div>
  );
}

// Usage:

function FastPage({ chartData }) {

  return (
    <SearchWrapper>
      <HeavyChart data={chartData} />
    </SearchWrapper>
  );
}

// SearchWrapper updates when typing.

// Its children were created by FastPage.
// If FastPage doesn't re-render, the same children element can be reused.

// This can prevent unnecessary child renders.

10. React.memo

// React.memo remembers the previous component render.

// If props haven't changed, React can skip rendering that component again.

// Useful for expensive components.

const HeavyChart = React.memo(function HeavyChart({ data }) {

  return (
    <div>
      Chart contains {data.length} points.
    </div>
  );

});

// If data remains the same,
// React.memo can skip rendering HeavyChart.

// IMPORTANT:

// React.memo performs a shallow comparison of props.
// If an object, array or function gets a new reference, React considers that prop changed.

11. useCallback

// Problem:

// Every time a parent renders, a newly created function gets a new reference.

// Even if its code is exactly the same.

// This can affect React.memo.

// SOLUTION: useCallback.

// It remembers a function reference between renders, until its dependencies change.

function Dashboard() {

  const [query, setQuery] = useState("");

  const handleReset = useCallback(() => {

    setQuery("");

  }, []);

  return (
    <div>

      <SearchBar
        query={query}
        onQueryChange={setQuery}
      />

      <button onClick={handleReset}>
        Reset
      </button>

    </div>
  );
}

// [] means this function doesn't depend on any changing reactive values.

// IMPORTANT:

// useCallback remembers a FUNCTION.
// useMemo remembers a CALCULATED VALUE.

// React.memo remembers/skips COMPONENT renders when props haven't changed.

// These are related but do different jobs.

12. COMPLETE DIFFERENCE

// useState:
// Stores data that changes.

// useEffect:
// Runs side effects after rendering.

// useMemo:
// Caches the result of a calculation.

// useCallback:
// Caches a function reference.

// React.memo:
// Can skip unnecessary component renders.

// Derived State:
// Calculate values from existing state or props.

// Lifting State Up:
// Move shared state to the closest common parent.

// Prop Drilling:
// Passing props through unnecessary middle components.

// Context API:
// Share data without manually passing props at every level.

// State Colocation:
// Keep state close to the component that needs it.

// Component Composition:
// Build components by passing other components as children.

FINAL INTERVIEW REVISION

// Q1. What is derived state?

// A value calculated from existing props or state.
// Avoid storing duplicate calculated values in useState.

// Q2. What is lifting state up?

// Moving shared state to the closest common parent so multiple child components can use the same data.

// Q3. What is a single source of truth?

// One component owns the shared state.

// Q4. What is prop drilling?

// Passing props through multiple components that don't actually need those props.

// Q5. How can you reset component state?

// Change its key to make React create a fresh component.

// Q6. What is state colocation?

// Keeping state as close as possible to where it is needed.

// Q7. Difference between useMemo and useCallback?

// useMemo caches a calculated value. useCallback caches a function reference.

// Q8. What is React.memo?

// It can prevent a component from rendering again when its props haven't changed.

// Q9. Should we always use useMemo and useCallback?

// No. Use them when they solve an actual performance problem.

// Q10. What is component composition?

// Building components by combining other components, often using the children prop.

*/
