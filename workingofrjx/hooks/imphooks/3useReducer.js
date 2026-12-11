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
