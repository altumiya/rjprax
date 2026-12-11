/*
          REACT JS FORM VALIDATION

1. WHAT IS VALIDATION?

- Validation means checking whether user input is correct.
- Before submitting a form, we check the entered data.

Example:
- Name should not be empty.
- Email should have a valid format.
- Password should have minimum 8 characters.
- Age should be greater than 18.
- Confirm password should match password.

WHY VALIDATION?
- Prevent incorrect data.
- Improve user experience.
- Prevent unnecessary API requests.
- Maintain data quality.

IMPORTANT:
Frontend validation improves user experience.
Backend validation is compulsory for security.
Never trust frontend validation alone.

2. TYPES OF VALIDATION

1. HTML validation (required, minLength, pattern).
2. JavaScript validation (if/else, conditions).
3. Regex validation (pattern matching).
4. Custom React validation.
5. Server-side validation (Node.js/backend).

3. HTML BUILT-IN VALIDATION

function App() {
  return (
    <form>
      <input
        type="text"
        required
        minLength={3}
        maxLength={20}
        placeholder="Enter name"
      />

      <input
        type="email"
        required
        placeholder="Enter email"
      />

      <input
        type="password"
        required
        minLength={8}
        maxLength={20}
        placeholder="Enter password"
      />

      <input
        type="number"
        min={18}
        max={60}
        placeholder="Enter age"
      />

      <button type="submit">Submit</button>
    </form>
  );
}

/*
IMPORTANT HTML ATTRIBUTES:

required       = Field cannot be empty.
minLength      = Minimum characters.
maxLength      = Maximum characters.
min            = Minimum number.
max            = Maximum number.
pattern        = Regex pattern.
type="email"   = Checks basic email format.
type="number"  = Accepts numeric input.
type="url"     = Checks URL format.

HTML validation happens automatically when submitting a normal form.

You can disable it using:
<form noValidate>
Useful when implementing your own validation.

4. JAVASCRIPT CUSTOM VALIDATION

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const name = e.target.name.value;

    if (!name) {
      alert("Name is required");
      return;
    }

    if (name.length < 3) {
      alert("Name must contain 3 characters");
      return;
    }

    alert("Form submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" placeholder="Enter name" />

      <button type="submit">Submit</button>
    </form>
  );
}

/*
e.preventDefault()
- Stops the browser's default form submission.

return
- Stops further validation when an error occurs.

We can use multiple if conditions to validate different fields.

5. WHAT IS REGEX?

REGEX = Regular Expression.

- Regex is a pattern used to check text.
- It helps us validate email, password, phone number,
  username, etc.

Basic syntax:

const regex = /pattern/;

regex.test(value);

test() returns:
true  = Pattern matches.
false = Pattern does not match.

6. IMPORTANT REGEX SYMBOLS

^       = Start of string.
$       = End of string.
.       = Any character except line terminators.
\d      = Any digit (0-9).
\D      = Any non-digit.
\w      = Letter, digit or underscore.
\W      = Anything except letter, digit, underscore.
\s      = Whitespace.
\S      = Non-whitespace.

[abc]   = a, b or c.
[a-z]   = Lowercase letters.
[A-Z]   = Uppercase letters.
[0-9]   = Numbers.

+       = One or more.
*       = Zero or more.
?       = Zero or one.
{3}     = Exactly 3 times.
{3,}    = Minimum 3 times.
{3,8}   = Between 3 and 8 times.

()      = Grouping.
|       = OR.
\       = Escape special characters.

7. COMMON REGEX EXAMPLES

// Only letters
const nameRegex = /^[A-Za-z]+$/;

// Name with spaces
const nameRegex2 = /^[A-Za-z ]+$/;

// Only numbers
const numberRegex = /^[0-9]+$/;

// Indian mobile number (10 digits, starts 6-9)
const phoneRegex = /^[6-9]\d{9}$/;

// Basic email validation
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Password:
// At least 8 characters
// One uppercase letter
// One lowercase letter
// One number
// One special character

const passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

// Username: letters, numbers and underscore
// Minimum 3 and maximum 15 characters

const usernameRegex = /^[a-zA-Z0-9_]{3,15}$/;

// Test regex

console.log(emailRegex.test("test@gmail.com")); // true
console.log(phoneRegex.test("9876543210"));     // true

8. REGEX WITH REACT

function App() {

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      alert("Invalid email");
      return;
    }

    alert("Valid email");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="email" placeholder="Enter email" />

      <button>Submit</button>
    </form>
  );
}

/*
Remember:regex.test(value) checks whether the valuematches the regex pattern.

9. REACT VALIDATION USING useState

- useState stores form data and error messages.
- We can display errors immediately.
- Useful when we need real-time validation.

import { useState } from "react";

function App() {

  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const validateEmail = (value) => {

    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value) {
      return "Email is required";
    }

    if (!regex.test(value)) {
      return "Enter a valid email";
    }

    return "";
  };

  const handleChange = (e) => {

    const value = e.target.value;

    setEmail(value);
    setError(validateEmail(value));
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const errorMessage = validateEmail(email);

    setError(errorMessage);

    if (errorMessage) return;

    alert("Form submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        value={email}
        onChange={handleChange}
        placeholder="Enter email"
      />

      {error && <p>{error}</p>}

      <button>Submit</button>

    </form>
  );
}

/*
IMPORTANT:

value       = Connects input with React state.
onChange    = Updates state when user types.
setError    = Updates the error message.
error &&    = Displays error only when an error exists.

This is called controlled input validation.

10. VALIDATION ON DIFFERENT EVENTS

onChange:
- Validates while the user types.
- Real-time validation.

onBlur:
- Validates when the user leaves the input field.
- Prevents showing errors before the user interacts.

onSubmit:
- Validates when the user submits the form.

BEST PRACTICE:

- Validate required fields on submit.
- Validate fields on blur for a better experience.
- Use onChange to clear or update existing errors.
- Always validate again before submission.

11. VALIDATE MULTIPLE FIELDS

import { useState } from "react";

function App() {

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {

    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = "Invalid email";
    }

    if (form.password.length < 8) {
      newErrors.password = "Minimum 8 characters required";
    }

    return newErrors;
  };

  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const validationErrors = validate();

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    alert("Form submitted successfully");
  };

  return (
    <form onSubmit={handleSubmit}>

      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
      />

      <p>{errors.name}</p>

      <input
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
      />

      <p>{errors.email}</p>

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
      />

      <p>{errors.password}</p>

      <button>Submit</button>

    </form>
  );
}

/*
IMPORTANT CONCEPTS:

[e.target.name]: e.target.value

- Dynamic object property.
- Updates whichever input the user changes.

Object.keys(errors)
- Returns an array of error property names.

Object.keys(errors).length
- Checks how many validation errors exist.

Object.keys(errors).length > 0
- Means validation failed.

12. WHAT IS useActionState?

useActionState is a React hook used to manage the state of a form action.

It is especially useful for:

- Form submission.
- Validation errors.
- Success messages.
- Pending submission state.
- Server actions.

Import:

import { useActionState } from "react";

Syntax:

const [state, formAction, isPending] =
  useActionState(actionFunction, initialState);

THREE VALUES:

1. state
   - Stores the result returned by the action.
   - Can contain validation errors or success messages.

2. formAction
   - Function connected to the form's action attribute.
   - Runs when the form is submitted.

3. isPending
   - true while the action is running.
   - false when the action finishes.

IMPORTANT: useActionState is available in React 19.

13. VALIDATION USING useActionState

import { useActionState } from "react";

// Initial state
const initialState = {
  errors: {},
  success: ""
};

// Action function
async function registerAction(prevState, formData) {

  // Get form values
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");

  // Store validation errors
  const errors = {};

  // Name validation
  if (!name.trim()) {
    errors.name = "Name is required";
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    errors.email = "Invalid email";
  }

  // Password validation
  if (password.length < 8) {
    errors.password = "Minimum 8 characters required";
  }

  // If errors exist, return them
  if (Object.keys(errors).length > 0) {
    return {
      errors,
      success: ""
    };
  }

  // Normally, call your API here.
  // Example:
  // await fetch("/api/register", { ... });

  return {
    errors: {},
    success: "Registration successful!"
  };
}

function App() {

  const [state, formAction, isPending] =
    useActionState(registerAction, initialState);

  return (

    <form action={formAction}>

      <input
        name="name"
        placeholder="Enter name"
      />

      {state.errors.name && (
        <p>{state.errors.name}</p>
      )}

      <input
        name="email"
        type="email"
        placeholder="Enter email"
      />

      {state.errors.email && (
        <p>{state.errors.email}</p>
      )}

      <input
        name="password"
        type="password"
        placeholder="Enter password"
      />

      {state.errors.password && (
        <p>{state.errors.password}</p>
      )}

      <button disabled={isPending}>
        {isPending ? "Submitting..." : "Register"}
      </button>

      {state.success && <p>{state.success}</p>}

    </form>
  );
}

/*
HOW DOES IT WORK?

STEP 1:
User fills the form.

STEP 2:
User clicks Register.

STEP 3:
action={formAction} triggers registerAction.

STEP 4:
React provides FormData to registerAction.

STEP 5:
We extract values using formData.get().

STEP 6:
We validate name, email and password.

STEP 7:
If errors exist, return errors.

STEP 8:
useActionState updates state automatically.

STEP 9:
React displays the returned error messages.

STEP 10:
If everything is valid, perform the API request and return a success message.

14. WHAT IS FormData?

FormData is a browser API used to collect form values.

const formData = new FormData(formElement);

formData.get("email");

In useActionState:

async function action(prevState, formData) {

  const email = formData.get("email");

}

IMPORTANT:

<input name="email" />

The name attribute is important.

formData.get("email")
- Finds the input whose name is email.

Other useful methods:

formData.get("name")
- Gets the first value.

formData.getAll("hobbies")
- Gets all values for the same name.

formData.has("email")
- Checks whether a field exists.

formData.entries()
- Returns all key-value pairs.

15. useActionState vs useState

useState:

- Manually manage input values.
- Manually handle form submission.
- Manually manage errors.
- Useful for controlled inputs.
- Useful for real-time validation.

useActionState:

- Manages form action results.
- Automatically receives FormData.
- Manages returned errors and success messages.
- Provides pending state.
- Useful for form submissions and async actions.

IMPORTANT:
useActionState does NOT automatically validate forms.
You still write your own validation logic.
It also does not automatically prevent duplicatesubmissions in every possible scenario.

16. useActionState WITH API / FETCH

async function registerAction(prevState, formData) {

  const name = formData.get("name");
  const email = formData.get("email");

  // Frontend validation first
  if (!name.trim()) {
    return {
      error: "Name is required"
    };
  }

  try {

    const response = await fetch(
      "http://localhost:4000/api/register",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          name,
          email
        })
      }
    );

    // Handle unsuccessful HTTP responses
    const data = await response.json();

    if (!response.ok) {
      return {
        error: data.message || "Registration failed"
      };
    }

    return {
      success: "Registration successful!"
    };

  } catch (error) {

    return {
      error: "Server connection failed"
    };
  }
}

/*
IMPORTANT:
fetch() does not automatically throw an errorfor HTTP 400, 404 or 500 responses.

response.ok:
- true for successful HTTP status codes.
- false for unsuccessful HTTP status codes.

try/catch:- Handles network errors and other thrown errors.

Backend:- Must independently validate all incoming data.

17. useFormStatus

useFormStatus is another React hook.

import { useFormStatus } from "react-dom";

function SubmitButton() {

  const { pending } = useFormStatus();

  return (
    <button disabled={pending}>
      {pending ? "Submitting..." : "Submit"}
    </button>
  );
}

/*
IMPORTANT:

- Must be used inside a child component of a form.
- Reads the submission status of its parent form.
- Useful for disabling buttons during submission.

useFormStatus vs useActionState:

useActionState:
- Manages action state and returned data.
- Provides isPending.

useFormStatus:
- Reads the status of the parent form.
- Provides pending and other form information.

You don't need both for every form.

18. IMPORTANT VALIDATION METHODS

value.trim()
- Removes spaces from the beginning and end.
- Useful for checking empty text inputs.

regex.test(value)
- Checks whether text matches a pattern.

value.length
- Checks the number of characters.

Object.keys(errors).length
- Checks how many errors exist.

Number(value)
- Converts a value into a number.

Number.isNaN(value)
- Checks whether a value is NaN.

value === confirmPassword
- Checks whether passwords match.

Example:

if (password !== confirmPassword) {
  errors.confirmPassword = "Passwords do not match";
}

19. IMPORTANT BEST PRACTICES

1. Always validate on the backend too.

2. Never trust frontend validation.

3. Use trim() for text fields.

4. Display clear error messages.

5. Don't show errors before the user interacts
   with the form unnecessarily.

6. Disable submit buttons while submitting.

7. Handle network errors using try/catch.

8. Check response.ok after fetch.

9. Never store passwords in plain text.

10. Never expose API secrets in React frontend.

11. Use a proper validation library for large forms.

12. Avoid repeating validation logic.

13. Validate data types, lengths and allowed values.

14. Don't rely only on Regex for complex validation.

15. Validate on both client and server.

20. POPULAR REACT VALIDATION LIBRARIES

1. Zod
   - Schema-based validation.
   - TypeScript friendly.
   - Reusable validation rules.

2. Yup
   - Schema-based validation.
   - Commonly used with Formik.

3. React Hook Form
   - Efficient form management.
   - Minimizes unnecessary re-renders.
   - Supports Zod and Yup.

4. Formik
   - Form state management.
   - Validation and submission handling.

IMPORTANT DIFFERENCE:

React Hook Form = Form management.

Zod / Yup = Data validation.

They can work together.

Example combination:

React Hook Form + Zod

Useful for larger professional applications.

21. WHICH METHOD SHOULD YOU USE?

Simple form:
- HTML validation + useState.

Real-time validation:
- useState + custom validation.

Form submission with action:
- useActionState.

Large professional forms:
- React Hook Form + Zod.

Backend:
- Validate again using a backend validation library
  or your own validation logic.

Remember:
useActionState is not a replacement for every form
management or validation solution.

22. COMPLETE FORM SUBMISSION FLOW

USER ENTERS DATA
       |
       v
FRONTEND VALIDATION
       |
       v
ANY ERRORS?
       |
       |---- YES ----> DISPLAY ERRORS
       |
       NO
       |
       v
SUBMIT FORM
       |
       v
FETCH API REQUEST
       |
       v
BACKEND VALIDATION
       |
       v
VALID DATA?
       |
       |---- NO ----> RETURN BACKEND ERRORS
       |
       YES
       |
       v
SAVE DATA IN DATABASE
       |
       v
RETURN SUCCESS RESPONSE
       |
       v
DISPLAY SUCCESS MESSAGE

*/
