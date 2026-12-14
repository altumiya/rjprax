// 1. CORE REACT ARCHITECTURE
// React architecture = How we organise UI, components, data and logic.

// Main building blocks:
// Components = UI building blocks.
// Props = Pass data from parent to child.
// State = Store changing data.
// Hooks = Manage state and component behaviour.
// Context / Redux = Share data globally.
// Routing = Navigate between pages.

// Flow:
// App → Components → Props / State → UI

// 2. COMPONENT-BASED ARCHITECTURE
// React divides UI into small, independent, reusable components.

// Example: E-commerce website

// App
//  ├── Header
//  ├── Navbar
//  ├── ProductList
//  │     └── ProductCard
//  ├── Cart
//  └── Footer

// WHY?
// Easier to reuse, maintain, test and manage code.
// Each component handles a specific part of the UI.

// 3. CONTAINER VS PRESENTATIONAL COMPONENTS
// Container Component:
// Handles API calls, state, data and business logic.

// Presentational Component:
// Only displays UI using props.

// Example:

// Container
function ProductContainer() {
    const products = ["Phone", "Laptop"];

    return <ProductList products={products} />;
}

// Presentational
function ProductList({ products }) {
    return (
        <ul>
            {products.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}

// WHY?
// Separates business logic from UI.

// NOTE: Traditional pattern; modern React can combine both.

// 4. SMART VS DUMB COMPONENTS

// Smart Component:
// Manages state, API calls and business logic.
// Usually knows how data works.

// Dumb Component:
// Receives data through props and displays UI.
// Usually does not manage business logic.

// Smart = Handles logic.
// Dumb = Displays UI.

// NOTE: These are informal names, not strict React rules.

// 5. REUSABLE VS COMPOSABLE COMPONENTS

// Reusable Component: A component that can be used in multiple places.

// Example: Button used on Login, Signup and Product pages.

// Composable Component: Building complex UI by combining smaller components.

// Example:
// Page = Header + Sidebar + Content + Footer.

// Reusable = Use the same component again.
// Composable = Combine components to build UI.

// 6. CONTROLLED VS UNCONTROLLED COMPONENTS

// Controlled Component:
// React state controls the input value.
// Input changes are handled using onChange.

// Example:
function ControlledInput() {
    const [name, setName] = useState("");

    return (
        <input
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
    );
}

// Uncontrolled Component:
// DOM manages the input value.
// Access its value using useRef.

// Example:
function UncontrolledInput() {
    const nameRef = useRef(null);

    function handleSubmit() {
        console.log(nameRef.current.value);
    }

    return (
        <>
            <input ref={nameRef} />
            <button onClick={handleSubmit}>Submit</button>
        </>
    );
}

// Controlled = React manages input value.
// Uncontrolled = DOM manages input value.

// 7. PROP DRILLING

// Passing props through multiple components just to reach a deeply nested component.

// Example:

// App → Parent → Child → Grandchild

// App passes data to Parent.
// Parent passes it to Child.
// Child passes it to Grandchild.

// Even if Parent and Child don't need the data.

// PROBLEM:
// Makes code difficult to manage.

// SOLUTION:
// Context API or Redux for shared data.

// 8. LIFTING STATE UP

// Moving state from a child component to its nearest common parent.

// WHY?
// When multiple components need the same state, keep that state in their common parent.

// Example:

function Parent() {
    const [count, setCount] = useState(0);

    return (
        <>
            <ChildA count={count} />
            <ChildB setCount={setCount} />
        </>
    );
}

// ChildA displays count.
// ChildB updates count.

// Both share the same state through Parent.

// IMPORTANT:
// Lift state up when sibling components need to share or coordinate data.

// QUICK REVISION

// Core Architecture = Overall React structure.
// Component-Based = Divide UI into components.
// Container = Handles logic and data.
// Presentational = Displays UI.
// Smart = Manages logic and state.
// Dumb = Mainly displays UI.
// Reusable = Use components multiple times.
// Composable = Combine smaller components.
// Controlled = React controls input value.
// Uncontrolled = DOM controls input value.
// Prop Drilling = Passing props through multiple levels.
// Lifting State Up = Move shared state to common parent.
