// 1. INTRODUCTION: REACT vs REDUX vs REDUX TOOLKIT

// REACT:
// - A JavaScript library used to build UI.
// - useState manages local component state.
// - Props share data between parent and child components.
// - Context API shares data between components.

// REDUX:
// - A state management library.
// - Stores shared application data in one central store.
// - Components can access and update shared data.

// REDUX TOOLKIT (RTK):
// - Official recommended way to write Redux.
// - Reduces Redux boilerplate.
// - Provides configureStore, createSlice, createAsyncThunk,
//   RTK Query and other useful features.

// EXAMPLE:
// - React: Displays products and cart.
// - Redux: Manages shared cart and product state.
// - RTK: Makes creating and managing Redux easier.

// WHEN TO USE:
// - useState: Local form input, toggle, modal.
// - Context: Simple shared data (theme, authentication).
// - Redux Toolkit: Complex shared state (cart, products, user,
//   filters, wishlist, notifications).


// 2. REDUX ARCHITECTURE

// COMPONENT
//    |
//    | useDispatch()
//    v
// ACTION
//    |
//    v
// REDUCER (updates state)
//    |
//    v
// STORE (central state)
//    |
//    | useSelector()
//    v
// COMPONENT (UI updates)

// IMPORTANT:
// - Store = Central place containing application state.
// - Action = Describes what happened.
// - Reducer = Decides how state changes.
// - Dispatch = Sends an action.
// - Selector = Reads data from the store.
// - State = Current application data.

// REDUX TOOLKIT ARCHITECTURE:

// React Component
//       |
// useDispatch()
//       |
// createSlice action
//       |
// Reducer updates state
//       |
// Redux Store
//       |
// useSelector()
//       |
// Updated UI


// 3. INSTALLATION AND PROJECT SETUP

// Install Redux Toolkit and React Redux:

// npm install @reduxjs/toolkit react-redux

// Install React Router:

// npm install react-router-dom

// Optional: Persist Redux data:

// npm install redux-persist

// Suggested folder structure:

// src/
//   app/
//     store.js
//
//   features/
//     cart/
//       cartSlice.js
//     products/
//       productSlice.js
//     auth/
//       authSlice.js
//
//   pages/
//     Home.jsx
//     Products.jsx
//     Cart.jsx
//
//   components/
//     Header.jsx
//     ProductCard.jsx
//
//   App.jsx
//   main.jsx


// 4. CREATE A REDUX SLICE

// cartSlice.js

import { createSlice } from "@reduxjs/toolkit";

// Initial state = Default data when application starts.

const initialState = {
    items: [],
    totalQuantity: 0
};

// createSlice creates:
// 1. Action creators.
// 2. Action types.
// 3. Reducers.

// Immer is included, so we can write state.items.push().
// RTK safely produces an immutable state update internally.

const cartSlice = createSlice({

    name: "cart",

    initialState,

    reducers: {

        // ADD ITEM TO CART

        addToCart: (state, action) => {

            const product = action.payload;

            const existing = state.items.find(
                item => item.id === product.id
            );

            if (existing) {

                existing.quantity += 1;

            } else {

                state.items.push({
                    ...product,
                    quantity: 1
                });

            }

            state.totalQuantity = state.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

        },


        // INCREASE QUANTITY

        increaseQty: (state, action) => {

            const item = state.items.find(
                item => item.id === action.payload
            );

            if (item) {
                item.quantity += 1;
            }

            state.totalQuantity = state.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

        },


        // DECREASE QUANTITY (NEVER BELOW 1)

        decreaseQty: (state, action) => {

            const item = state.items.find(
                item => item.id === action.payload
            );

            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }

            state.totalQuantity = state.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

        },


        // REMOVE A PARTICULAR ITEM

        removeItem: (state, action) => {

            state.items = state.items.filter(
                item => item.id !== action.payload
            );

            state.totalQuantity = state.items.reduce(
                (total, item) => total + item.quantity,
                0
            );

        },


        // CLEAR ENTIRE CART

        clearCart: (state) => {

            state.items = [];
            state.totalQuantity = 0;

        }

    }

});

// Export actions for components.

export const {
    addToCart,
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart
} = cartSlice.actions;

// Export reducer for store.

export default cartSlice.reducer;


// 5. CREATE REDUX STORE

// app/store.js

import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../features/cart/cartSlice";

// configureStore automatically provides:
// - Redux DevTools support.
// - Middleware.
// - Good default Redux settings.
// - Combines multiple reducers.

export const store = configureStore({

    reducer: {

        cart: cartReducer

        // Add more slices here:
        // products: productReducer,
        // auth: authReducer,
        // wishlist: wishlistReducer

    }

});

// IMPORTANT:
// Store contains:
// {
//   cart: { items: [], totalQuantity: 0 },
//   products: {...},
//   auth: {...}
// }


// 6. CONNECT REDUX WITH REACT

// main.jsx

import React from "react";
import ReactDOM from "react-dom/client";

import { Provider } from "react-redux";

import { store } from "./app/store";

import App from "./App";

ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <Provider store={store}>

        <App />

    </Provider>

);

// Provider makes Redux store accessible to all child components.

// Without Provider, useSelector/useDispatch cannot access the Redux store.


// 7. IMPORTANT REDUX HOOKS

// 1. useSelector()
// - Reads data from Redux store.

// const cart = useSelector(state => state.cart.items);

// 2. useDispatch()
// - Sends actions to Redux.

// const dispatch = useDispatch();
// dispatch(addToCart(product));

// 3. useStore()
// - Gives access to the actual Redux store.
// - Rarely needed in normal components.

// const store = useStore();
// const currentState = store.getState();

// 4. useSelector + useDispatch are the two main hooks.

// NOTE:
// useState and useEffect are React hooks.
// useSelector and useDispatch are React Redux hooks.


// 8. DISPLAY CART DATA

// Cart.jsx

import { useSelector, useDispatch } from "react-redux";

import {
    increaseQty,
    decreaseQty,
    removeItem,
    clearCart
} from "../features/cart/cartSlice";

function Cart() {

    const dispatch = useDispatch();

    // Read cart data from Redux.

    const items = useSelector(state => state.cart.items);

    const totalQuantity = useSelector(
        state => state.cart.totalQuantity
    );

    // Calculate total price.

    const totalPrice = items.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );

    return (

        <div>

            <h2>My Cart ({totalQuantity})</h2>

            {items.map(item => (

                <div key={item.id}>

                    <h3>{item.name}</h3>

                    <p>Price: ₹{item.price}</p>

                    <p>Quantity: {item.quantity}</p>

                    <button
                        onClick={() =>
                            dispatch(decreaseQty(item.id))
                        }
                    >
                        -
                    </button>

                    <button
                        onClick={() =>
                            dispatch(increaseQty(item.id))
                        }
                    >
                        +
                    </button>

                    <button
                        onClick={() =>
                            dispatch(removeItem(item.id))
                        }
                    >
                        Remove
                    </button>

                </div>

            ))}

            <h3>Total: ₹{totalPrice}</h3>

            <button
                onClick={() => dispatch(clearCart())}
            >
                Clear Cart
            </button>

        </div>

    );

}
