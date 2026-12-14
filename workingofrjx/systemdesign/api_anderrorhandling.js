// 1. WHAT IS API ARCHITECTURE?

// API architecture = How React communicates with the backend.

// Example:
// React frontend → API → Node.js/Express → MongoDB.

// Why do we need it?
// - Fetch data from backend.
// - Send data to backend.
// - Update and delete records.
// - Handle errors consistently.
// - Avoid repeating API code.
// - Make applications easier to maintain.

// 2. WHAT IS A SERVICE LAYER?

// Service layer = A separate place for API communication.

// Instead of writing API calls inside every component, we keep them inside service files.

// Without service layer:
// Component → API call.

// With service layer:
// Component → Hook/Thunk → Service → API → Backend.

// Benefits:
// - Reuse API functions.
// - Less code duplication.
// - Easy maintenance.
// - UI and API logic remain separate.

// 3. API ARCHITECTURE / FOLDER STRUCTURE

// src/
// |
// ├── app/
// |   └── store.js
// |
// ├── services/
// |   └── apiClient.js       // Centralised Axios configuration.
// |
// ├── features/
// |   └── products/
// |       ├── ProductList.jsx
// |       ├── productService.js
// |       ├── productSlice.js
// |       └── productHooks.js
// |
// ├── components/
// |   └── Loader.jsx
// |
// ├── utils/
// |   └── handleApiError.js
// |
// └── App.jsx

// apiClient.js     → Common API configuration.
// productService.js → Product-related API calls.
// productSlice.js   → Redux state and API status.
// productHooks.js   → Reusable React logic.
// handleApiError.js → Common error formatting.

// 4. CENTRALised API CONFIGURATION

// Problem:
// Every component creates its own Axios instance.
// Every API call repeats base URL, headers and settings.

// Solution:
// Create ONE reusable Axios instance.

// apiClient.js

// import axios from "axios";

// const apiClient = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   timeout: 10000,
//   withCredentials: true
// });

// export default apiClient;

// WHY?
// - One common base URL.
// - Common request configuration.
// - Common timeout.
// - Common headers and credentials.
// - Interceptors can be configured once.

// IMPORTANT:
// withCredentials allows supported cross-origin credentials such as cookies. Backend CORS must also allow credentials.
// Never store secret keys/passwords in VITE environment variables. Frontend environment variables are visible in the browser.

// 5. WHAT ARE AXIOS INTERCEPTORS?

// Interceptors = Functions that run automatically before a request or after a response.

// REQUEST INTERCEPTOR:
// Runs before sending an API request.

// Example uses:
// - Attach authentication token when using Bearer auth.
// - Add common headers.
// - Log requests.

// RESPONSE INTERCEPTOR:
// Runs after receiving a response.

// Example uses:
// - Handle common errors.
// - Handle expired authentication.
// - Format error messages.

// Example:

// apiClient.interceptors.request.use(
//   (config) => {
//     // Add common request configuration if required.
//     return config;
//   },
//   (error) => Promise.reject(error)
// );

// apiClient.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     // Handle or format common API errors.
//     return Promise.reject(error);
//   }
// );

// IMPORTANT:
// Interceptors centralise common behaviour.
// Avoid showing a toast for every error automatically. Otherwise, duplicate notifications can appear.

// 6. SERVICE LAYER EXAMPLE

// productService.js

// import apiClient from "../../services/apiClient";

// export const getProducts = async () => {
//   const response = await apiClient.get("/products");
//   return response.data;
// };

// export const createProduct = async (product) => {
//   const response = await apiClient.post("/products", product);
//   return response.data;
// };

// export const updateProduct = async (id, product) => {
//   const response = await apiClient.patch(`/products/${id}`, product);
//   return response.data;
// };

// export const deleteProduct = async (id) => {
//   const response = await apiClient.delete(`/products/${id}`);
//   return response.data;
// };

// IMPORTANT:
// Keep API functions related to one feature together.
// Don't write the same API request in multiple components.

// 7. API METHODS

// GET     → Fetch/read data.
// POST    → Create/send new data.
// PUT     → Replace an existing resource.
// PATCH   → Partially update a resource.
// DELETE  → Delete a resource.

// Example:
// GET    /products
// POST   /products
// GET    /products/123
// PATCH  /products/123
// DELETE /products/123

// 8. WHAT IS CENTRALISED API ERROR HANDLING?

// Centralised error handling = Managing common API errors in one place instead of repeating error logic everywhere.

// Common errors:

// 400 → Bad request.
// 401 → Unauthenticated.
// 403 → Forbidden.
// 404 → Resource not found.
// 422 → Validation error (if supported by backend).
// 500 → Internal server error.
// Network error → No response from server.
// Timeout → Request took too long.

// Example:

// try {
//   const products = await getProducts();
// } catch (error) {
//   // Handle the error.
// }

// WHY CENTRALISE?
// - Consistent error messages.
// - Less duplicate code.
// - Easier debugging.
// - Easier maintenance.

// 9. CENTRALised ERROR HANDLER

// utils/handleApiError.js

// export const handleApiError = (error) => {
//   if (error.response) {
//     // Server responded with an error status.
//     return error.response.data?.message || "Server error";
//   }

//   if (error.request) {
//     // Request was sent but no response received.
//     return "Server is not responding";
//   }

//   // Request could not be configured or another error occurred.
//   return error.message || "Something went wrong";
// };

// Usage:

// try {
//   await getProducts();
// } catch (error) {
//   const message = handleApiError(error);
//   console.log(message);
// }

// IMPORTANT:
// Error handler formats the error.
// The component or notification system decides how to show it.

// Axios response errors and network errors are different.

// 10. WHAT IS TOAST NOTIFICATION?

// Toast = Small temporary notification shown on screen.

// Examples:
// - Product added successfully.
// - Login successful.
// - Something went wrong.
// - Product deleted successfully.

// Popular library: React Toastify.

// Installation:
// npm install react-toastify

// App.jsx:

// import { ToastContainer } from "react-toastify";

// function App() {
//   return (
//     <>
//       <ToastContainer position="top-right" />
//       {/* Application components */}
//     </>
//   );
// }

// Show notification:

// import { toast } from "react-toastify";

// toast.success("Product added successfully");
// toast.error("Something went wrong");
// toast.info("Please login");
// toast.warning("Low stock");

// IMPORTANT:
// Place ToastContainer once in the application.
// Call toast.success/error wherever required.

// 11. CENTRALised TOAST NOTIFICATIONS

// Instead of repeating toast messages everywhere, create a common notification helper.

// utils/notify.js

// import { toast } from "react-toastify";

// export const notify = {
//   success: (message) => toast.success(message),
//   error: (message) => toast.error(message),
//   info: (message) => toast.info(message),
//   warning: (message) => toast.warning(message)
// };

// Usage:

// notify.success("Product added");
// notify.error("Unable to save product");

// Benefits:
// - Consistent notifications.
// - Easy to change toast behaviour.
// - Less repeated code.

// IMPORTANT:
// Toast = Notification.
// Error handler = Error processing.
// They perform different jobs.

// 12. HOW API + ERROR + TOAST WORK TOGETHER

// User clicks Add to Cart.
//          ↓
// Component calls service function.
//          ↓
// Service sends API request.
//          ↓
// Backend processes request.
//          ↓
// SUCCESS:
// Response received.
// State updated.
// toast.success("Added to cart").
//          ↓
// ERROR:
// Axios interceptor/error handler processes error.
// Component receives error.
// toast.error(error message).

// Don't show both inline error and toast for the same problem unless there is a clear reason.

// 13. LOADING, SUCCESS, ERROR & EMPTY STATES

// Every API-driven UI should consider:

// LOADING → Data is being fetched.
// SUCCESS → Data received successfully.
// EMPTY   → Request succeeded, but no data exists.
// ERROR   → Request failed.

// Example:

// if (loading) return <Loader />;
// if (error) return <p>{error}</p>;
// if (products.length === 0) return <p>No products found</p>;

// return <ProductList products={products} />;

// WHY?
// Users should know what is happening instead of seeing a blank screen.

// 14. WHERE DOES REDUX TOOLKIT FIT?

// React component → Dispatches action.
// createAsyncThunk → Calls API service.
// extraReducers → Handles pending/fulfilled/rejected.
// Redux store → Stores application state.
// React component → Displays updated state.

// createAsyncThunk:
// Handles asynchronous operations.

// extraReducers:
// Handles the different request states.

// RTK Query:
// Alternative Redux Toolkit solution for API fetching,
// caching, loading and error management.

// IMPORTANT:
// Don't use createAsyncThunk AND RTK Query for every API.
// Choose the approach that fits the application.

// 15. IMPORTANT API BEST PRACTICES

// 1. Keep API calls outside UI components.
// 2. Use one central API client.
// 3. Use environment variables for API base URLs.
// 4. Handle loading, success and errors.
// 5. Avoid duplicate API requests.
// 6. Cancel unnecessary requests when appropriate.
// 7. Validate data on frontend and backend.
// 8. Don't expose secret keys.
// 9. Handle authentication centrally where appropriate.
// 10. Avoid showing duplicate toast notifications.
// 11. Use pagination for large datasets.
// 12. Use caching when appropriate.
// 13. Don't blindly retry POST requests.
// 14. Clean up requests and subscriptions when necessary.

// 16. IMPORTANT DIFFERENCES

// API CLIENT:
// Common Axios configuration.

// SERVICE LAYER:
// Contains feature-specific API functions.

// INTERCEPTOR:
// Automatically processes requests/responses.

// ERROR HANDLER:
// Converts errors into understandable messages.

// TOAST:
// Displays temporary notifications.

// REDUX:
// Manages shared application state.

// RTK QUERY:
// Manages API fetching, caching and request states.

// CUSTOM HOOK:
// Reuses React logic and connects UI to data.

// COMPONENT:
// Displays the UI and handles user interaction.

// FINAL INTERVIEW SUMMARY

// I keep API architecture separate from UI components.
// I use a centralised Axios instance for common configuration, feature-based service files for API calls and interceptors
// for common request/response handling.

// I centralise error formatting and use React Toastify for consistent success and error notifications.

// I also handle loading, success, empty and error states to make the application reliable and maintainable.

// REMEMBER:
// Component → Hook/Thunk → Service → API Client → Backend.
// Backend → API Client → Service → State → Component.
