import React, { useRef, useState } from "react";
// 1. WHAT IS useRef?
// useRef is a React Hook.

// It allows us to store a value without causing a re-render.

// It is mainly used for:
// 1. Accessing HTML elements directly.
// 2. Focusing input fields.
// 3. Showing/hiding elements.
// 4. Storing values that should not cause re-render.
// 5. Keeping track of previous values.

// Syntax:

const myRef = useRef(initialValue);

// myRef.current gives us the stored value.

// IMPORTANT:
// useRef returns an object.
// We access or change its value using .current.

// 2. BASIC useRef EXAMPLE

function BasicExample() {

    const count = useRef(0);

    const increase = () => {

        count.current = count.current + 1;

        console.log(count.current);

        // Value changes, but React does not re-render.
    };

    return (
        <div>

            <h2>Check console</h2>

            <button onClick={increase}>
                Increase
            </button>

        </div>
    );
}

// 3. ACCESS HTML ELEMENT USING useRef
// Most common use of useRef.

// Example: Automatically focus an input field.

function FocusInput() {

    const inputRef = useRef(null);

    const handleFocus = () => {

        // inputRef.current refers to the actual input element.

        inputRef.current.focus();

        // focus() is a normal JavaScript DOM method.
    };

    return (
        <div>

            <input
                type="text"
                ref={inputRef}
                placeholder="Enter your name"
            />

            <button onClick={handleFocus}>
                Focus Input
            </button>

        </div>
    );
}

// 4. CONTROLLED INPUT VS useRef

// CONTROLLED INPUT:

// React controls the input value using useState.

// Whenever the user types:
// 1. onChange runs.
// 2. State gets updated.
// 3. React updates the input.

function ControlledInput() {

    const [name, setName] = useState("");

    return (
        <div>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter name"
            />

            <h3>{name}</h3>

            // Input value is controlled by React state.

        </div>
    );
}

// UNCONTROLLED INPUT:

// Here, we use useRef instead of useState.
// React does not control every keystroke.
// We read the value when needed.

function UncontrolledInput() {

    const nameRef = useRef(null);

    const showName = () => {

        alert(nameRef.current.value);

    };

    return (
        <div>

            <input
                type="text"
                ref={nameRef}
                placeholder="Enter name"
            />

            <button onClick={showName}>
                Get Name
            </button>

        </div>
    );
}

// DIFFERENCE:

// useState = React controls the input.
// useRef = We directly read the input value.

// Use useState when you need to display or validate input values while the user types.

// Use useRef when you only need the value when submitting or performing an action.

// 5. HIDE AND SHOW PASSWORD USING useRef

// We can access the input element and change its type.

// NOTE:
// For normal React hide/show functionality, useState is generally the better choice.

function PasswordExample() {

    const [showPassword, setShowPassword] = useState(false);

    return (
        <div>

            <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter password"
            />

            <button
                onClick={() => setShowPassword(!showPassword)}
            >
                {showPassword ? "Hide" : "Show"}
            </button>

        </div>
    );
}

// 6. HIDE AND SHOW USING useRef

// We can also directly change an HTML element.

function RefPasswordExample() {

    const passwordRef = useRef(null);

    const togglePassword = () => {

        const input = passwordRef.current;

        if (input.type === "password") {

            input.type = "text";

        } else {

            input.type = "password";

        }

    };

    return (
        <div>

            <input
                type="password"
                ref={passwordRef}
                placeholder="Enter password"
            />

            <button onClick={togglePassword}>
                Show / Hide
            </button>

        </div>
    );
}

// 7. CLEAR INPUT USING useRef

function ClearInput() {

    const inputRef = useRef(null);

    const clearInput = () => {

        inputRef.current.value = "";

        // Directly clears the input value.

    };

    return (
        <div>

            <input
                ref={inputRef}
                placeholder="Enter something"
            />

            <button onClick={clearInput}>
                Clear
            </button>

        </div>
    );
}

// 8. SCROLL TO AN ELEMENT USING useRef

function ScrollExample() {

    const sectionRef = useRef(null);

    const scrollToSection = () => {

        sectionRef.current.scrollIntoView({
            behavior: "smooth"
        });

        // Scrolls directly to the referenced element.
    };

    return (
        <div>

            <button onClick={scrollToSection}>
                Go to Section
            </button>

            <div style={{ height: "700px" }}></div>

            <h2 ref={sectionRef}>
                Welcome to my section!
            </h2>

        </div>
    );
}

// 9. useRef TO STORE PREVIOUS VALUE

function PreviousValue() {

    const [count, setCount] = useState(0);

    const previousCount = useRef(0);

    const increase = () => {

        previousCount.current = count;

        setCount(count + 1);

    };

    return (
        <div>

            <h2>Current: {count}</h2>

            <h2>Previous: {previousCount.current}</h2>

            <button onClick={increase}>
                Increase
            </button>

        </div>
    );
}

// 10. IMPORTANT RULES OF useRef

// 1. Import useRef from React.
//    import { useRef } from "react";

// 2. Always call useRef at the top level of a component.
// 3. Initial value is usually null when referencing HTML elements.
//    const inputRef = useRef(null);

// 4. Use ref={inputRef} to connect it to an HTML element.
// 5. Use inputRef.current to access that element.
// 6. Changing .current does NOT cause a re-render.
// 7. useRef keeps its value between renders.
// 8. Do not call hooks inside loops, conditions or nested functions.
// 9. Avoid changing DOM elements directly when normal React state can handle the same task.
// 10. Do not use ref.current as a replacement for state when the UI needs to update.
// 11. useState vs useRef

// useState:
// - Stores data.
// - Changing data causes re-render.
// - Used for forms, counters, toggles, UI updates.

// useRef:
// - Stores data.
// - Changing .current does not cause re-render.
// - Used for DOM access, focus, scrolling, timers.

// FINAL INTERVIEW ANSWER

// useRef is a React Hook that stores a mutable value between component renders without causing re-renders.
// It is commonly used to access DOM elements directly, focus inputs, scroll to elements and store values that do not need to update the UI.

// Example:
// const inputRef = useRef(null);
//
// <input ref={inputRef} />
//
// inputRef.current.focus();

// WHY IS useRef LESS FREQUENTLY USED?
// useRef is less frequently used because most React applications need to update UI, which is handled by useState.
// useRef is mainly needed for specific situations.

// WHEN TO USE WHICH HOOK?

// useState:
// - Update UI.
// - Counters, forms, toggles, input values.

// useEffect:
// - Perform side effects after rendering.
// - API calls, timers, event listeners.

// useRef:
// - Access HTML elements directly.
// - Focus input fields.
// - Scroll to elements.
// - Access video/audio elements.
// - Store timer IDs.
// - Store previous values.
// - Store values without causing re-render.

// WHY NOT USE useRef EVERYWHERE?

// Example:

const count = useRef(0);
count.current++;

// Value changes, but UI does NOT update.

// Compare with useState:

const [count, setCount] = useState(0);
setCount(count + 1);

// Value changes AND React updates the UI.

// IMPORTANT DIFFERENCE
// useState = Changes data + updates UI.
// useEffect = Performs side effects after rendering.
// useRef = Stores data without re-rendering or accesses DOM elements.
