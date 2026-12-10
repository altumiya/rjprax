/*
REACT CONTEXT API

1. WHAT IS CONTEXT API?

- Context API is a built-in React feature.
- It allows us to share data between components.
- We don't need to pass props manually through every component.
- It helps solve the problem of PROP DRILLING.

Example:

App
 ├── Navbar
 │    └── Profile
 │         └── UserName
 │
 └── Footer

Suppose App has user data, but UserName needs it.

Without Context:
- Pass user from App -> Navbar -> Profile -> UserName.
- Even if Navbar and Profile don't need user, they must pass it further.

This is called PROP DRILLING.

With Context:
- App provides user data.
- UserName directly accesses that data.
- No need to pass props through intermediate components.

2. WHY DO WE USE CONTEXT API?

- To avoid prop drilling.
- To share data between multiple components.
- To manage globally accessible data.
- To make component communication easier.

Common examples:
- Logged-in user information.
- Authentication status.
- Theme (dark/light).
- Language selection.
- Shopping cart data.

IMPORTANT:
Context API is NOT a replacement for all state management.Use it when multiple components need the same data.

3. THREE MAIN THINGS IN CONTEXT API

1. createContext()
   - Creates a context.

2. Provider
   - Supplies data to components.

3. useContext()
   - Allows components to access that data.

4. STEP-BY-STEP IMPLEMENTATION

// STEP 1: CREATE CONTEXT

// UserContext.jsx

import { createContext } from "react";

// Creates a context.
export const UserContext = createContext();

// STEP 2: CREATE A PROVIDER

// UserProvider.jsx

import { useState } from "react";
import { UserContext } from "./UserContext";

function UserProvider({ children }) {

    const [user, setUser] = useState("Altaf");

    return (

        // Provider shares user and setUser with children.

        <UserContext.Provider value={{ user, setUser }}>

            {children}

        </UserContext.Provider>
    );
}

export default UserProvider;


// WHAT IS children?

// children means whatever components we wrap inside UserProvider.

// STEP 3: WRAP COMPONENTS WITH PROVIDER

// App.jsx

import UserProvider from "./UserProvider";
import Navbar from "./Navbar";

function App() {

    return (

        <UserProvider>

            <Navbar />

        </UserProvider>
    );
}

export default App;


// Now Navbar and all its child components can access the UserContext data.

// STEP 4: ACCESS CONTEXT DATA

// Profile.jsx

import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile() {

    const { user, setUser } = useContext(UserContext);

    return (

        <div>

            <h1>Hello {user}</h1>

            <button onClick={() => setUser("Rahul")}>
                Change User
            </button>

        </div>
    );
}

export default Profile;

// useContext(UserContext):
// Directly accesses the data provided by UserProvider.

// setUser():
// Updates the state in UserProvider.

// When user changes, components consuming this context get updated automatically.

5. HOW DOES CONTEXT API WORK?

1. createContext() creates a context.
2. Provider supplies data using the value prop.
3. We wrap components inside the Provider.
4. useContext() reads the provided data.
5. When the context value changes, consuming components
   re-render.

FLOW:

createContext()
      |
      v
UserProvider
      |
      |---- value={{ user, setUser }}
      |
      v
     App
      |
      v
   Navbar
      |
      v
   Profile
      |
      v
useContext(UserContext)
      |
      v
 Access user and setUser

6. CONTEXT API WITH MULTIPLE VALUES

const [user, setUser] = useState("Altaf");
const [age, setAge] = useState(30);
const [theme, setTheme] = useState("dark");

<UserContext.Provider
    value={{ user, setUser, age, setAge, theme, setTheme }}
>
    {children}
</UserContext.Provider>

// We can share multiple values through one context.
// Objects, arrays, functions and state setters can all be passed through value.

7. CONTEXT API WITH MULTIPLE CONTEXTS

// We can create separate contexts for separate purposes.

// ThemeContext.jsx
export const ThemeContext = createContext();

// AuthContext.jsx
export const AuthContext = createContext();

// CartContext.jsx
export const CartContext = createContext();

// Wrap the application with multiple providers.

<AuthProvider>
    <ThemeProvider>
        <CartProvider>
            <App />
        </CartProvider>
    </ThemeProvider>
</AuthProvider>

// Each context manages a different type of data.
// This makes code easier to maintain and organize.

8. CONTEXT API VS PROPS

PROPS:
- Pass data from parent to child.
- Data must be passed through intermediate components.
- Best for normal parent-child communication.

CONTEXT:
- Shares data with deeply nested components.
- Avoids passing props through every component.
- Best for data needed by multiple components.

IMPORTANT:
Context does NOT mean we should stop using props.Props are still useful and often simpler.

9. CONTEXT API VS REDUX

CONTEXT API:
- Built into React.
- Simple to set up.
- Useful for sharing data.
- No additional library required.

REDUX:
- External state management library.
- Provides a structured way to manage complex state.
- Offers tools for debugging and predictable updates.
- Useful for large applications with complex state logic.

IMPORTANT:
Context API shares data.
It does not automatically provide all the advanced state management features of Redux.

10. CONTEXT API AND PERFORMANCE

IMPORTANT:

- When a Provider's value changes, components consuming
  that context are notified and generally re-render.
- Even if a component only uses one property from the
  context object, a change to the context value can
  trigger its re-render.

HOW TO IMPROVE PERFORMANCE?

1. Create separate contexts for unrelated data.
2. Avoid unnecessary changes to context values.
3. Use React.memo where appropriate.
4. Use useMemo to stabilize object values when useful.
5. Move providers closer to components that need them.

Example:

const value = useMemo(
    () => ({ user, setUser }),
    [user]
);

<UserContext.Provider value={value}>
    {children}
</UserContext.Provider>

// useMemo prevents creating a new value object on
// every provider render when dependencies haven't changed.

// IMPORTANT:
// useMemo is an optimization, not a requirement.

11. DEFAULT VALUE IN createContext()

const UserContext = createContext("Guest");

// "Guest" is the default value.

// If a component uses this context without a matching Provider above it, it receives "Guest".

// If a Provider exists, its value is used instead.

12. IMPORTANT RULES

1. Import useContext and createContext from React.
2. Provider must be above the components consuming it.
3. useContext must be called inside a React component or a custom Hook.
4. Context data can contain state and functions.
5. Updating Provider state updates consumers.
6. Context does not replace props.
7. Context does not automatically make data persistent.
8. Context is not a database.
9. Context does not automatically optimize performance.
10. A component outside the Provider cannot access its provided value.


13. MODERN REACT CONTEXT SYNTAX (REACT 19)

// Traditional syntax (works in React 19 too):

<UserContext.Provider value={user}>
    {children}
</UserContext.Provider>

// React 19 also supports:

<UserContext value={user}>
    {children}
</UserContext>

// Both provide context to child components.

// The traditional .Provider syntax is still widely used and works in earlier React versions too.

14. WHEN SHOULD YOU USE CONTEXT API?

USE IT WHEN:

- Many components need logged-in user information.
- Multiple components need theme information.
- Multiple components need language settings.
- Different components need shared application state.

AVOID IT WHEN:

- Only one child needs data from its parent.
- Normal props can solve the problem easily.
- You are putting every single state variable into one giant context unnecessarily.

15. INTERVIEW QUESTIONS

Q1. What is Context API?
Ans: Context API is a built-in React feature that allowsus to share data between components without passing
props through every intermediate component.

Q2. What is prop drilling?
Ans: Passing props through multiple intermediate components that don't actually need that data.

Q3. What is createContext()?
Ans: It creates a context object for sharing data.

Q4. What is Provider?
Ans: Provider makes context data available to its descendant components.

Q5. What is useContext()?
Ans: A React Hook used to access context data.

Q6. Does Context API replace Redux?
Ans: No. Context is useful for sharing data, whereas Redux provides a more complete state management solution.

Q7. Does Context API cause re-renders?
Ans: Yes. When the provided context value changes,components consuming that context are notified and generally re-render.

Q8. Can we use multiple contexts?
Ans: Yes. We can create separate contexts for user,theme, cart and other application data.

Q9. Can Context API work without useState?
Ans: Yes. We can provide static values or other valueswithout using useState.

Q10. Does Context API store data permanently?
Ans: No. Context data is not automatically persistedafter refreshing the browser.
*/
