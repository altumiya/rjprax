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

// 9. ADD PRODUCTS FROM PRODUCT LISTING

// ProductCard.jsx

import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";

function ProductCard({ product }) {

    const dispatch = useDispatch();

    return (

        <div>

            <h3>{product.name}</h3>

            <p>₹{product.price}</p>

            <button
                onClick={() => dispatch(addToCart(product))}
            >
                Add To Cart
            </button>

        </div>

    );

}

// Parent component passes product data through props.

// <ProductCard product={product} />

// IMPORTANT:
// Props pass product information.
// Redux stores and manages shared cart information.

// 10. REDUX FOR OTHER FEATURES (NOT JUST CART)

// Example: Wishlist

// wishlistSlice.js

import { createSlice } from "@reduxjs/toolkit";

const wishlistSlice = createSlice({

    name: "wishlist",

    initialState: {
        items: []
    },

    reducers: {

        addWishlist: (state, action) => {

            const exists = state.items.some(
                item => item.id === action.payload.id
            );

            if (!exists) {
                state.items.push(action.payload);
            }

        },

        removeWishlist: (state, action) => {

            state.items = state.items.filter(
                item => item.id !== action.payload
            );

        },

        clearWishlist: (state) => {

            state.items = [];

        }

    }

});

export const {
    addWishlist,
    removeWishlist,
    clearWishlist
} = wishlistSlice.actions;

export default wishlistSlice.reducer;

// Other possible slices:
// - authSlice: Login, logout, user information.
// - productSlice: Product listing and filters.
// - wishlistSlice: Saved products.
// - themeSlice: Dark/light mode.
// - notificationSlice: Application notifications.
// - orderSlice: Order information.


// 11. API CALLING WITH REDUX TOOLKIT

// There are TWO common approaches:

// A. createAsyncThunk + extraReducers
// B. RTK Query

// createAsyncThunk:
// - Used to create asynchronous actions.
// - Useful for API requests.
// - You manage loading, success and error states.

// RTK Query:
// - Built-in API data fetching and caching solution.
// - Automatically manages loading, errors and caching.
// - Less manual code.

// Use one approach for a particular API workflow.
// You do not need to use both for the same request.


// 12. createAsyncThunk

// productSlice.js

import {
    createSlice,
    createAsyncThunk
} from "@reduxjs/toolkit";

// createAsyncThunk creates an async action.

// Syntax:
// createAsyncThunk("actionName", async (argument) => {})

// Fetch products from API.

export const fetchProducts = createAsyncThunk(

    "products/fetchProducts",

    async () => {

        const response = await fetch(
            "https://fakestoreapi.com/products"
        );

        // fetch does not reject automatically for HTTP 404/500.
        // Always check response.ok.

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        return await response.json();

    }

);

// createAsyncThunk automatically generates THREE states:

// 1. pending   = API request started.
// 2. fulfilled = API request successful.
// 3. rejected  = API request failed.

// These are handled using extraReducers.

const productSlice = createSlice({

    name: "products",

    initialState: {

        items: [],
        loading: false,
        error: null

    },

    reducers: {

        clearProducts: (state) => {

            state.items = [];
            state.error = null;

        }

    },

    extraReducers: (builder) => {

        builder

            // API STARTED

            .addCase(fetchProducts.pending, (state) => {

                state.loading = true;
                state.error = null;

            })

            // API SUCCESSFUL

            .addCase(fetchProducts.fulfilled, (state, action) => {

                state.loading = false;
                state.items = action.payload;

            })

            // API FAILED

            .addCase(fetchProducts.rejected, (state, action) => {

                state.loading = false;

                state.error =
                    action.error.message || "Something went wrong";

            });

    }

});

export const { clearProducts } = productSlice.actions;

export default productSlice.reducer;


// 13. WHAT IS extraReducers?

// reducers:
// - Handle actions created inside the same slice.
// - Example: addToCart, removeItem, clearCart.

// extraReducers:
// - Handle actions created outside the slice.
// - Commonly used for createAsyncThunk.
// - Handles pending, fulfilled and rejected.

// API FLOW:

// dispatch(fetchProducts())
//          |
//          v
//       PENDING
//          |
//     API REQUEST
//          |
//     -------------
//     |           |
//  SUCCESS      FAILURE
//     |           |
// FULFILLED    REJECTED
//     |           |
// Store data   Store error
//     |           |
// UI updates   Error displayed


// 14. ADD PRODUCT REDUCER TO STORE

// store.js

import productReducer from "../features/products/productSlice";

export const store = configureStore({

    reducer: {

        cart: cartReducer,
        products: productReducer,
        wishlist: wishlistReducer

    }

});

// Every reducer gets its own section in Redux state.


// 15. DISPLAY API DATA IN REACT

// Products.jsx

import { useEffect } from "react";

import { useSelector, useDispatch } from "react-redux";

import { fetchProducts } from "../features/products/productSlice";

function Products() {

    const dispatch = useDispatch();

    const { items, loading, error } = useSelector(
        state => state.products
    );

    // Fetch products when component loads.

    useEffect(() => {

        dispatch(fetchProducts());

    }, [dispatch]);

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    if (error) {
        return <h2>Error: {error}</h2>;
    }

    return (

        <div>

            <h2>Products</h2>

            {items.map(product => (

                <div key={product.id}>

                    <h3>{product.title}</h3>

                    <p>₹{product.price}</p>

                </div>

            ))}

        </div>

    );

}

// IMPORTANT:
// useEffect triggers the API action.
// dispatch sends the action.
// createAsyncThunk performs the request.
// extraReducers updates Redux state.
// useSelector reads updated state.
// React updates the UI.


// 16. RTK QUERY (ANOTHER API APPROACH)

// RTK Query is included inside Redux Toolkit.
// It automatically manages:
// - API requests.
// - Loading states.
// - Error states.
// - Caching.
// - Refetching.
// - Cache invalidation.

// apiSlice.js

import {
    createApi,
    fetchBaseQuery
} from "@reduxjs/toolkit/query/react";

export const productApi = createApi({

    reducerPath: "productApi",

    baseQuery: fetchBaseQuery({

        baseUrl: "https://fakestoreapi.com/"

    }),

    endpoints: (builder) => ({

        getProducts: builder.query({

            query: () => "products"

        }),

        getProductById: builder.query({

            query: (id) => `products/${id}`

        })

    })

});

// Automatically generates React hooks.

export const {
    useGetProductsQuery,
    useGetProductByIdQuery
} = productApi;


// Add API reducer and middleware to store.js.

// reducer:

// [productApi.reducerPath]: productApi.reducer

// middleware:

// middleware: (getDefaultMiddleware) =>
//     getDefaultMiddleware().concat(productApi.middleware)


// Use RTK Query in Products.jsx:

// const {
//     data = [],
//     isLoading,
//     isError,
//     error,
//     refetch
// } = useGetProductsQuery();

// if (isLoading) return <p>Loading...</p>;
// if (isError) return <p>Error loading products</p>;

// return data.map(product => (
//     <p key={product.id}>{product.title}</p>
// ));

// IMPORTANT RTK QUERY HOOKS:

// useGetProductsQuery()
// - Fetches data and subscribes to cache.

// useGetProductByIdQuery(id)
// - Fetches one product.

// refetch()
// - Manually requests data again.

// isLoading
// - Initial loading.

// isFetching
// - Any ongoing fetch, including refetch.

// isError
// - Request failed.

// isSuccess
// - Request successful.

// data
// - Returned API data.

// RTK QUERY MUTATIONS:

// builder.mutation()
// - Used for POST, PUT, PATCH and DELETE requests.

// Example:

// addProduct: builder.mutation({
//     query: (newProduct) => ({
//         url: "products",
//         method: "POST",
//         body: newProduct
//     })
// })

// Generates useAddProductMutation().

// const [addProduct, { isLoading, error }] =
//     useAddProductMutation();

// await addProduct(newProduct).unwrap();

// .unwrap() gives the actual response or throws an error.

// CACHE INVALIDATION:

// providesTags: ["Products"]
// invalidatesTags: ["Products"]

// When a mutation invalidates a tag, subscribed queries
// providing that tag can automatically refetch.

// RTK QUERY vs ASYNC THUNK:

// createAsyncThunk:
// - More control over API logic.
// - Manually manage loading/error states.
// - Useful for complex workflows.

// RTK Query:
// - Less code for normal API fetching.
// - Automatic caching and request management.
// - Excellent for server data.
