/*
                  REACT useReducer HOOK

1. WHAT IS useReducer?

- useReducer is a React Hook used to manage state.
- It is an alternative to useState.
- It is especially useful when state logic becomes complex.
- It helps manage multiple related state changes in one place.

Example:
- Shopping cart
- Todo application
- Form management
- User authentication
- Multiple related state updates

2. WHY useReducer?

Imagine a shopping cart.

You need to:
- Add products.
- Remove products.
- Increase quantity.
- Decrease quantity.
- Calculate total price.

Using multiple useState hooks can make the logic complicated.

useReducer puts all state-changing logic inside one reducer
function.

Think of it like this:

USER ACTION
     |
     v
DISPATCH
     |
     v
REDUCER FUNCTION
     |
     v
NEW STATE
     |
     v
REACT RE-RENDERS COMPONENT

3. BASIC SYNTAX

import { useReducer } from "react";

const [state, dispatch] = useReducer(reducer, initialState);

THREE IMPORTANT THINGS:

1. state
   - Current state value.

2. dispatch
   - Function used to send an action to the reducer.

3. reducer
   - Function that decides how state should change.

4. initialState
   - Starting state value.

Syntax of reducer:

function reducer(state, action) {

  switch (action.type) {

    case "ACTION_NAME":
      return newState;

    default:
      return state;
  }
}

4. FIRST useReducer EXAMPLE (COUNTER)

import { useReducer } from "react";

// Starting state
const initialState = 0;

// Reducer function
function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return state + 1;

    case "DECREMENT":
      return state - 1;

    case "RESET":
      return 0;

    default:
      return state;
  }
}

function App() {

  const [count, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>

      <h1>{count}</h1>

      <button onClick={() => dispatch({ type: "INCREMENT" })}>
        +
      </button>

      <button onClick={() => dispatch({ type: "DECREMENT" })}>
        -
      </button>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

    </div>
  );
}

/*
HOW IT WORKS:

1. Initial count = 0.

2. User clicks +.

3. dispatch sends:
   { type: "INCREMENT" }

4. Reducer receives current state and action.

5. Reducer checks action.type.

6. It returns state + 1.

7. React updates the state and re-renders.

IMPORTANT:

dispatch({ type: "INCREMENT" })

- dispatch sends an action.

action.type
- Identifies which action was requested.

switch
- Checks which action was received.

return
- Returns the new state.

default
- Returns existing state if action is unknown.

5. WHAT IS AN ACTION?

An action is an object that tells the reducer what change should happen.

Example:

dispatch({
  type: "INCREMENT"
});

Here:

type = "INCREMENT"

It tells the reducer what the user wants to do.

Actions can contain additional data called payload.

6. WHAT IS PAYLOAD?

Payload means additional data sent with an action.

Example:

dispatch({
  type: "INCREMENT_BY",
  payload: 5
});

Reducer:

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT_BY":
      return state + action.payload;

    default:
      return state;
  }
}

/*
If current state = 10
Payload = 5

New state = 15

action.payload contains the additional data.

IMPORTANT:
type tells WHAT to do.
payload provides DATA needed to do it.

7. useReducer WITH OBJECT STATE

import { useReducer } from "react";

const initialState = {
  name: "",
  age: 18
};

function reducer(state, action) {

  switch (action.type) {

    case "UPDATE_NAME":
      return {
        ...state,
        name: action.payload
      };

    case "UPDATE_AGE":
      return {
        ...state,
        age: action.payload
      };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

function App() {

  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <div>

      <input
        value={state.name}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_NAME",
            payload: e.target.value
          })
        }
      />

      <input
        type="number"
        value={state.age}
        onChange={(e) =>
          dispatch({
            type: "UPDATE_AGE",
            payload: Number(e.target.value)
          })
        }
      />

      <h2>{state.name}</h2>
      <h2>{state.age}</h2>

      <button onClick={() => dispatch({ type: "RESET" })}>
        Reset
      </button>

    </div>
  );
}

/*
IMPORTANT:

...state
- Copies existing object properties.

name: action.payload
- Updates only the name.

age: action.payload
- Updates only the age.

WHY SPREAD OPERATOR?

React state should not be mutated directly.

Always return a new object or array


8. useReducer WITH ARRAY

import { useReducer } from "react";

const initialState = [];

function reducer(state, action) {

  switch (action.type) {

    case "ADD":
      return [...state, action.payload];

    case "REMOVE":
      return state.filter(
        (item) => item.id !== action.payload
      );

    default:
      return state;
  }
}

function App() {

  const [todos, dispatch] = useReducer(
    reducer,
    initialState
  );

  const addTodo = () => {

    dispatch({
      type: "ADD",
      payload: {
        id: Date.now(),
        text: "Learn React"
      }
    });
  };

  const removeTodo = (id) => {

    dispatch({
      type: "REMOVE",
      payload: id
    });
  };

  return (
    <div>

      <button onClick={addTodo}>Add Todo</button>

      {todos.map((todo) => (

        <div key={todo.id}>

          {todo.text}

          <button onClick={() => removeTodo(todo.id)}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

/*
IMPORTANT:

[...state]
- Creates a new array.

filter()
- Creates a new array without the matching item.

Date.now()
- Generates a timestamp that can be used as an ID.

key
- Helps React identify list items.

9. CRUD OPERATIONS USING useReducer

CRUD = CREATE, READ, UPDATE, DELETE.

const initialState = [];

function reducer(state, action) {

  switch (action.type) {

    // CREATE
    case "ADD":
      return [...state, action.payload];

    // READ
    case "READ":
      return state;

    // UPDATE
    case "UPDATE":
      return state.map((item) =>
        item.id === action.payload.id
          ? { ...item, ...action.payload }
          : item
      );

    // DELETE
    case "DELETE":
      return state.filter(
        (item) => item.id !== action.payload
      );

    default:
      return state;
  }
}

/*
ADD:
Adds a new object.

READ:
Returns the existing state.
Usually we directly read state in JSX.
A separate READ action is often unnecessary.

UPDATE:
Finds matching ID and updates its properties.

DELETE:
Removes the matching object.

IMPORTANT:
Every operation returns a new array.
Original state is not mutated.

10. useReducer WITH MULTIPLE ACTIONS

Example: Shopping cart.

const initialState = {
  cart: [],
  total: 0
};

function reducer(state, action) {

  switch (action.type) {

    case "ADD_TO_CART":

      return {
        ...state,

        cart: [...state.cart, action.payload]
      };

    case "CLEAR_CART":

      return {
        cart: [],
        total: 0
      };

    default:
      return state;
  }
}

/*
You can manage multiple related state values inside one reducer.
However, total should generally be calculated from cart items rather than maintained separately when
it can be derived easily.

11. useReducer vs useState

useState:

- Simple state management.
- Easy to understand.
- Suitable for simple values.
- Suitable for independent state variables.
- Less code for simple operations.

useReducer:

- Useful for complex state logic.
- Handles multiple related actions.
- Keeps state-changing logic in one function.
- Makes complex updates easier to organize.
- Useful when many components need to trigger
  different actions.

EXAMPLE:

useState:
const [count, setCount] = useState(0);

setCount(count + 1);

useReducer:
dispatch({ type: "INCREMENT" });

IMPORTANT:

useReducer is NOT automatically faster than useState.

Choose based on complexity and readability.

12. useReducer vs useContext

useReducer:
- Manages state and state-changing logic.

useContext:
- Shares data between components without passing props through every level.

Can we combine them?

YES!

useReducer + useContext is a common combination.

Example:

const StateContext = createContext();
const DispatchContext = createContext();

function AppProvider({ children }) {

  const [state, dispatch] = useReducer(
    reducer,
    initialState
  );

  return (
    <StateContext.Provider value={state}>

      <DispatchContext.Provider value={dispatch}>
        {children}
      </DispatchContext.Provider>

    </StateContext.Provider>
  );
}

/*
Now any nested component can access state and dispatch using useContext.

This helps manage global or shared state.

Remember:
useReducer manages state.
useContext shares state.

13. LAZY INITIALIZATION

Sometimes creating initial state requires an expensive calculation.

useReducer supports lazy initialization.

Syntax:

useReducer(reducer, initialArg, init);

Example:

function createInitialState(initialValue) {

  return {
    count: initialValue * 2
  };
}

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return {
        ...state,
        count: state.count + 1
      };

    default:
      return state;
  }
}

function App() {

  const [state, dispatch] = useReducer(
    reducer,
    10,
    createInitialState
  );

  return <h1>{state.count}</h1>;
}

/*
initialArg = 10

init = createInitialState

Initial count = 20.

React calls the init function to calculate the initial state.

Useful when initial state calculation is expensive.

14. useReducer WITH LOCAL STORAGE

Useful when you want to preserve state after refresh.

const initialState = () => {

  const saved = localStorage.getItem("count");

  return saved ? JSON.parse(saved) : 0;
};

function reducer(state, action) {

  switch (action.type) {

    case "INCREMENT":
      return state + 1;

    default:
      return state;
  }
}

function App() {

  const [count, dispatch] = useReducer(
    reducer,
    undefined,
    initialState
  );

  useEffect(() => {

    localStorage.setItem(
      "count",
      JSON.stringify(count)
    );

  }, [count]);

  return (
    <button onClick={() => dispatch({ type: "INCREMENT" })}>
      {count}
    </button>
  );
}

/*
IMPORTANT:

useEffect saves state whenever count changes.

JSON.stringify()
- Converts JavaScript data into a JSON string.

JSON.parse()
- Converts JSON string back into JavaScript data.

Local storage is browser storage.
Never store sensitive information unnecessarily.

15. IMPORTANT RULES OF useReducer

1. Reducer must be a pure function.

2. Do not directly mutate state.

3. Always return the new state.

4. Do not perform API requests inside reducer.

5. Do not use setTimeout or other side effects inside reducer.

6. Keep reducer logic predictable.

7. Handle unknown actions using default.

8. Use descriptive action names.

9. Use payload to pass additional data.

10. Keep related state together.

11. Avoid putting unrelated state into one reducer.

12. Reducer should not directly modify existing objects or arrays


16. IMPORTANT CONCEPT: PURE FUNCTION

A pure function:

- Gives the same output for the same input.
- Does not modify outside data.
- Does not cause side effects.

GOOD:

function reducer(state, action) {

  if (action.type === "INCREMENT") {
    return state + 1;
  }

  return state;
}

BAD:

function reducer(state, action) {

  state.count++;

  return state;
}

/*
Why is the second example bad?

- It directly changes existing state.
- It returns the same object reference.
- React may not detect the change correctly.

Always return a new object or array when changing object or array state.

17. IMPORTANT: dispatch IS NOT setState

useState:

setCount(5);

useReducer:

dispatch({
  type: "SET_COUNT",
  payload: 5
});

Reducer:

case "SET_COUNT":
  return action.payload;

/*
dispatch sends an action to the reducer.

It does not directly update state.

React processes the action and calculatesthe next state using the reducer.

State updates are scheduled by React.
Do not expect the state variable to change immediately inside the same event handler.


18. useReducer AND PERFORMANCE

Does useReducer improve performance?

Not automatically.

Its main benefit is organizing complex state logic.

Performance tips:

1. Keep state minimal.

2. Avoid unnecessary state duplication.

3. Use React.memo when appropriate.

4. Use useCallback when stable function references are actually needed.

5. Split context providers when unrelated state changes cause unnecessary consumers to re-render.

6. Keep reducer calculations efficient.

IMPORTANT:
dispatch has a stable identity.
You generally do not need to wrap dispatch inside useCallback.

19. useReducer AND API CALLS

Can we call fetch inside reducer?

NO.

Reducer must remain pure.

Correct approach:

async function fetchUsers(dispatch) {

  dispatch({ type: "LOADING" });

  try {

    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    const data = await response.json();

    dispatch({
      type: "SUCCESS",
      payload: data
    });

  } catch (error) {

    dispatch({
      type: "ERROR",
      payload: error.message
    });

  }
}

/*
Call fetchUsers from an event handler or useEffect.

Reducer only handles the state changes.

This separation makes the application easier to understand and debug.

20. useReducer vs Redux

useReducer:
- Built-in React Hook.
- Manages component or application state.
- No external library required.

Redux:
- External state management library.
- Provides centralized state management.
- Includes additional features and tooling.
- Redux Toolkit is the recommended way to write Redux.

SIMILARITY:

Both use reducer functions and actions.

DIFFERENCE:

useReducer is a React Hook.

Redux is a separate state management ecosystem.

useReducer is not a replacement for every Redux feature.


21. WHEN SHOULD YOU USE useReducer?

USE useState WHEN:

- Managing a counter.
- Showing or hiding elements.
- Managing a simple input.
- Managing independent values.

USE useReducer WHEN:

- Managing shopping cart operations.
- Managing multiple related form states.
- Managing complex CRUD operations.
- Managing multiple actions on the same state.
- State update logic becomes complicated.

USE useReducer + useContext WHEN:

- Multiple components need shared state.
- You want to avoid prop drilling.
- You need a simple shared state-management solution.

22. INTERVIEW QUESTIONS

Q1. What is useReducer?
A React Hook used to manage state through a reducerfunction and dispatched actions.

Q2. What are its arguments?
A reducer function, initial state and optionally an initialization function.

Q3. What does dispatch do?
It sends an action to the reducer.

Q4. What is a reducer?
A pure function that receives current state and action and returns the next state.

Q5. What is payload?
Additional data passed along with an action.

Q6. Can we mutate state inside reducer?
No. We should return new objects or arrays.

Q7. Can we call API inside reducer?
No. API calls are side effects and should happen outside the reducer.

Q8. Is useReducer faster than useState?
Not automatically. It mainly helps organize complex state logic.

Q9. Can we use useReducer with useContext?
Yes. This is a common way to share state across components.

Q10. What is lazy initialization?
It allows us to calculate initial state using an initialization function.

23. COMPLETE FLOW TO REMEMBER

INITIAL STATE
     |
     v
USER PERFORMS ACTION
     |
     v
dispatch({ type, payload })
     |
     v
REDUCER RECEIVES:
(state, action)
     |
     v
CHECK action.type
     |
     v
RETURN NEW STATE
     |
     v
REACT UPDATES COMPONENT
     |
     v
UI SHOWS NEW STATE

*/
