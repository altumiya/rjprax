import React, { useRef } from "react";

// 1. WHAT ARE UNCONTROLLED COMPONENTS?

// Uncontrolled components are form inputs whose values are managed by the DOM (HTML), not React state.
// React does not control the value on every keystroke.

// We read the input value only when required.

// Example:
// User types name -> DOM stores the value.
// User clicks Submit -> We read the value.

// 2. CONTROLLED VS UNCONTROLLED

// CONTROLLED COMPONENT:

// React controls the input using useState.

// const [name, setName] = useState("");

// <input
//   value={name}
//   onChange={(e) => setName(e.target.value)}
// />

// UNCONTROLLED COMPONENT:

// DOM controls the input value.

// <input ref={nameRef} />

// We read its value using:

// nameRef.current.value

// 3. UNCONTROLLED INPUT USING useRef

function UserForm() {

    const nameRef = useRef(null);
    const emailRef = useRef(null);

    const handleSubmit = (e) => {

        e.preventDefault();

        // Read input values using .current.value.

        const name = nameRef.current.value;
        const email = emailRef.current.value;

        console.log(name);
        console.log(email);

        // Clear inputs.

        nameRef.current.value = "";
        emailRef.current.value = "";

    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                type="text"
                ref={nameRef}
                placeholder="Enter name"
            />

            <input
                type="email"
                ref={emailRef}
                placeholder="Enter email"
            />

            <button type="submit">
                Submit
            </button>

        </form>
    );
}

// 4. UNCONTROLLED INPUT USING querySelector

// querySelector is a normal JavaScript DOM method.
// It finds an HTML element using its CSS selector.

// Example:
// document.querySelector("#username")

// # = ID
// . = CLASS
// input = HTML tag

function QueryForm() {

    const handleSubmit = (e) => {

        e.preventDefault();

        // Find input elements directly from the DOM.

        const name = document.querySelector("#username").value;

        const email = document.querySelector("#email").value;

        console.log(name, email);

    };

    return (
        <form onSubmit={handleSubmit}>

            <input
                id="username"
                placeholder="Enter name"
            />

            <input
                id="email"
                placeholder="Enter email"
            />

            <button type="submit">
                Submit
            </button>

        </form>
    );
}

// 5. UNCONTROLLED FORM WITH CHECKBOX

function CheckboxForm() {

    const termsRef = useRef(null);

    const handleSubmit = (e) => {

        e.preventDefault();

        // checked tells us whether checkbox is selected.

        console.log(termsRef.current.checked);

        if (termsRef.current.checked) {

            alert("Terms accepted");

        } else {

            alert("Please accept terms");

        }

    };

    return (
        <form onSubmit={handleSubmit}>

            <label>
                <input type="checkbox" ref={termsRef} />
                Accept Terms
            </label>

            <button type="submit">
                Submit
            </button>

        </form>
    );
}

// 6. UNCONTROLLED FORM WITH RADIO BUTTONS

function RadioForm() {

    const handleSubmit = (e) => {

        e.preventDefault();

        // Find the selected radio button.

        const gender = document.querySelector(
            'input[name="gender"]:checked'
        );

        // If nothing is selected, value will be null.

        console.log(gender ? gender.value : "Not selected");

    };

    return (
        <form onSubmit={handleSubmit}>

            <label>
                <input
                    type="radio"
                    name="gender"
                    value="Male"
                />
                Male
            </label>

            <label>
                <input
                    type="radio"
                    name="gender"
                    value="Female"
                />
                Female
            </label>

            <button type="submit">
                Submit
            </button>

        </form>
    );
}

// 7. UNCONTROLLED FORM WITH DROPDOWN

function DropdownForm() {

    const cityRef = useRef(null);

    const handleSubmit = (e) => {

        e.preventDefault();

        // Read selected dropdown value.

        console.log(cityRef.current.value);

    };

    return (
        <form onSubmit={handleSubmit}>

            <select ref={cityRef}>

                <option value="">Select City</option>
                <option value="Mumbai">Mumbai</option>
                <option value="Delhi">Delhi</option>
                <option value="Pune">Pune</option>

            </select>

            <button type="submit">
                Submit
            </button>

        </form>
    );
}

// 8. IMPORTANT DOM PROPERTIES

// input.value
// Gets the input's current value.

// input.checked
// Checks whether checkbox/radio is selected.

// input.type
// Gets or changes input type.

// input.focus()
// Automatically focuses an input.

// inputRef.current
// Accesses the referenced HTML element.

// document.querySelector()
// Finds the first matching HTML element.

// document.querySelectorAll()
// Finds all matching HTML elements.

// 9. IMPORTANT RULES

// 1. Uncontrolled inputs do not need useState.

// 2. useRef is generally preferred over querySelector when accessing elements inside a React component.

// 3. querySelector is normal JavaScript, not a React Hook.

// 4. Always use e.preventDefault() to stop the browser's default form submission when handling it with React.

// 5. Use type="submit" for form submission buttons.

// 6. Use type="button" for buttons that should not submit.

// 7. Use .value to read text, email and dropdown values.

// 8. Use .checked for checkbox and radio values.

// 9. Use required, type="email" and other HTML validation attributes where appropriate.

// 10. Avoid directly manipulating DOM elements when React state can manage the same functionality.

// 10. WHEN TO USE WHAT?

// CONTROLLED COMPONENTS (useState):
// - Live form validation.
// - Displaying input values immediately.
// - Dynamic forms.
// - Conditional UI based on input.

// UNCONTROLLED COMPONENTS (useRef):
// - Simple forms.
// - Reading values only on submission.
// - File inputs.
// - Integrating with third-party DOM libraries.

// querySelector:
// - Normal JavaScript DOM selection.
// - Prefer useRef for accessing specific elements in React.
