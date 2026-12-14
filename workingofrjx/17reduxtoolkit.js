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


// 17. LOCAL STORAGE vs SESSION STORAGE vs COOKIES

// These are browser storage mechanisms.
// Redux itself does NOT permanently save data.

// 1. LOCAL STORAGE:
// - Saves data even after browser closes.
// - Remains until manually removed.
// - Stores strings.
// - Suitable for non-sensitive preferences or cart data.

// localStorage.setItem("name", "Altaf");

// Get data:
// localStorage.getItem("name");

// Remove one item:
// localStorage.removeItem("name");

// Clear everything:
// localStorage.clear();

// Store objects:
// localStorage.setItem("cart", JSON.stringify(cart));

// Read objects:
// const cart = JSON.parse(
//     localStorage.getItem("cart") || "[]"
// );


// 2. SESSION STORAGE:
// - Saves data for the current browser tab session.
// - Generally removed when that tab session ends.

// sessionStorage.setItem("name", "Altaf");

// Get:
// sessionStorage.getItem("name");

// Remove:
// sessionStorage.removeItem("name");

// Clear:
// sessionStorage.clear();


// 3. COOKIES:
// - Small pieces of data stored by the browser.
// - Can have expiry dates.
// - Can be sent automatically with matching HTTP requests.
// - Useful for server-managed authentication.

// document.cookie = "theme=dark; max-age=3600; path=/";

// IMPORTANT COOKIE OPTIONS:

// HttpOnly:
// - JavaScript cannot read the cookie.
// - Set by the server.

// Secure:
// - Cookie sent only over HTTPS.

// SameSite:
// - Helps control cross-site cookie requests.

// For authentication, prefer server-set HttpOnly, Secure and appropriate SameSite cookies.

// Never store passwords or sensitive authentication tokens in localStorage just for convenience.


// 18. PERSIST REDUX DATA (SAVE AFTER REFRESH)

// Problem:
// Redux state normally resets after refreshing the page.

// Solution:
// Save selected Redux data in browser storage.

// OPTION A: MANUAL LOCAL STORAGE PERSISTENCE
// - Save data using store.subscribe().
// - Read initial data before creating the store.

// Example concept:

// const savedCart = JSON.parse(
//     localStorage.getItem("cart") || "[]"
// );

// Use savedCart as initialState in cartSlice.

// After creating store:

// store.subscribe(() => {

//     const cart = store.getState().cart;

//     localStorage.setItem(
//         "cart",
//         JSON.stringify(cart)
//     );

// });

// This saves the cart whenever Redux state changes.

// IMPORTANT:
// - Persist only the state you actually need.
// - Avoid saving loading/error states unnecessarily.
// - Validate stored data before trusting it.


// OPTION B: REDUX-PERSIST
// - A library that automatically persists selected Redux state.
// - Supports localStorage and sessionStorage.

// Install:
// npm install redux-persist

// store.js:

import { configureStore, combineReducers } from "@reduxjs/toolkit";

import {
    persistReducer,
    persistStore
} from "redux-persist";

import storage from "redux-persist/lib/storage";
// Default storage = localStorage.

// For sessionStorage:
// import storageSession from
// "redux-persist/lib/storage/session";

const rootReducer = combineReducers({

    cart: cartReducer,
    products: productReducer

});

const persistConfig = {

    key: "root",

    storage,

    // Persist only selected reducers.

    whitelist: ["cart"]

};

const persistedReducer = persistReducer(
    persistConfig,
    rootReducer
);

export const store = configureStore({

    reducer: persistedReducer,

    middleware: (getDefaultMiddleware) =>

        getDefaultMiddleware({

            serializableCheck: {

                // Redux Persist uses these special actions.

                ignoredActions: [
                    "persist/PERSIST",
                    "persist/REHYDRATE",
                    "persist/PAUSE",
                    "persist/PURGE",
                    "persist/REGISTER",
                    "persist/FLUSH",
                    "persist/REHYDRATE"
                ]

            }

        })

});

export const persistor = persistStore(store);

// main.jsx:

import { PersistGate } from "redux-persist/integration/react";

import { store, persistor } from "./app/store";

<Provider store={store}>

    <PersistGate loading={null} persistor={persistor}>

        <App />

    </PersistGate>

</Provider>

// PersistGate waits until saved Redux data is restored.

// PURGE PERSISTED DATA:

// import { persistor } from "./app/store";

// await persistor.purge();

// Removes persisted storage data.
// It does not automatically reset every live Redux state.
// Dispatch reset actions too when necessary.

// 19. CLEAR DATA: DIFFERENT TYPES

// Clear one item:
// dispatch(removeItem(id));

// Clear entire cart:
// dispatch(clearCart());

// Clear wishlist:
// dispatch(clearWishlist());

// Clear products:
// dispatch(clearProducts());

// Clear localStorage completely:
// localStorage.clear();

// Clear sessionStorage completely:
// sessionStorage.clear();

// Clear persisted Redux storage:
// await persistor.purge();

// IMPORTANT:
// Clearing Redux state and clearing browser storage are two different operations.

// If you clear Redux but persisted data remains, old data might return after refreshing.

// For logout:
// 1. Dispatch logout/reset actions.
// 2. Clear user-specific persisted data.
// 3. Clear server authentication session/cookie through the appropriate logout API.
// 4. Navigate to login page.

// Never clear all browser storage unnecessarily; other application preferences may be stored there.

// 20. REACT ROUTER + REDUX TOOLKIT

// Install:
// npm install react-router-dom

// App.jsx:

import {
    BrowserRouter,
    Routes,
    Route,
    Link
} from "react-router-dom";

import Home from "./pages/Home";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

function App() {

    return (

        <BrowserRouter>

            <nav>

                <Link to="/">Home</Link>

                <Link to="/products">Products</Link>

                <Link to="/cart">Cart</Link>

            </nav>

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/products"
                    element={<Products />}
                />

                <Route
                    path="/cart"
                    element={<Cart />}
                />

            </Routes>

        </BrowserRouter>

    );

}

// IMPORTANT:
// React Router = Controls pages/navigation.
// Redux Toolkit = Manages shared application data.

// They work together but have different responsibilities.

// 21. IMPORTANT REDUX CONCEPTS

// PAYLOAD:
// Data sent with an action.

// dispatch(addToCart(product));

// product becomes action.payload.

// IMMUTABILITY:
// Redux state should not be directly modified outside reducers.
// RTK uses Immer to make reducer updates easier.
// Immer is a library used by Redux Toolkit that allows us to write mutable-looking code while automatically maintaining immutable state.

// SELECTOR:
// Reads particular data from the Redux store.

// const items = useSelector(state => state.cart.items);

// MULTIPLE SLICES:
// Separate application features into separate slices.

// COMBINEREDUCERS:
// Combines multiple reducers into one root reducer.
// configureStore can also do this automatically.

// REDUX DEVTOOLS:
// Browser extension to inspect:
// - Current state.
// - Previous state.
// - Dispatched actions.
// - State changes.
// - Action history.

// THUNK:
// Middleware functionality that allows asynchronous logic such as API requests.

// MIDDLEWARE:
// Runs between dispatching an action and reaching reducers.

// 22. COMMON MISTAKES

// 1. Forgetting <Provider store={store}>.
//    useSelector/useDispatch will not work.

// 2. Forgetting to add a reducer to configureStore.
//    State will be undefined.

// 3. Using state.cart.items when slice is registered as products.
//    Always follow the store structure.

// 4. Forgetting to export slice actions.

// 5. Forgetting to dispatch an action.
//    dispatch(addToCart(product));

// 6. Forgetting key when using map().
//    key={product.id}

// 7. Forgetting response.ok with fetch().
//    HTTP errors do not automatically reject fetch.

// 8. Forgetting loading and error states for async requests.

// 9. Storing sensitive tokens in localStorage.

// 10. Saving unnecessary data in Redux.

// 11. Using Redux for every small input field.
//     Local state is often better.

// 12. Returning a new state AND mutating state in the same
//     RTK reducer. Choose one approach.

// 13. Forgetting to recalculate derived values.
//     Prefer calculating totals with selectors when possible.

// 14. Forgetting to reset user-specific data on logout.

// 23. FINAL REVISION: COMPLETE FLOW

// SETUP:
// Install Redux Toolkit and React Redux.

// STORE:
// Create configureStore().

// SLICE:
// Create createSlice() with initialState and reducers.

// PROVIDER:
// Wrap React application with <Provider store={store}/>.

// READ:
// useSelector(state => state.cart.items);

// UPDATE:
// useDispatch();
// dispatch(addToCart(product));

// API:
// createAsyncThunk() OR RTK Query.

// ASYNC THUNK:
// pending -> fulfilled -> rejected.

// EXTRA REDUCERS:
// Handle asynchronous actions.

// PERSISTENCE:
// localStorage / sessionStorage / redux-persist.

// CLEAR:
// Dispatch reset actions and clear persisted data
// when required.

// ROUTING:
// React Router handles pages.

// UI:
// Components read Redux data and display updated results.

// 24. MOST IMPORTANT DIFFERENCES (QUICK REVISION)

// useState:
// Local component state.

// Context API:
// Shares data across components.

// Redux:
// Central state management.

// Redux Toolkit:
// Simplifies Redux implementation.

// configureStore:
// Creates the Redux store.

// createSlice:
// Creates reducers and action creators.

// createAsyncThunk:
// Handles asynchronous logic.

// extraReducers:
// Handles external actions, especially async thunk states.

// useSelector:
// Reads Redux state.

// useDispatch:
// Sends Redux actions.

// Provider:
// Connects Redux store to React.

// RTK Query:
// Fetches, caches and manages API data.

// React Router:
// Handles navigation and pages.

// localStorage:
// Persistent browser storage.

// sessionStorage:
// Tab-session browser storage.

// Cookies:
// Browser-managed data that can be sent with requests.

// redux-persist:
// Automatically saves and restores selected Redux state.
