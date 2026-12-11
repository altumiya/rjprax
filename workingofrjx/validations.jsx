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
