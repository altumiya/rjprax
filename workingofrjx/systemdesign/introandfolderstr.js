// 1. WHAT IS REACT SYSTEM DESIGN?

// System design = Planning how to organise a React application.

// It decides:
// - Where components should be placed.
// - Where API calls and business logic should live.
// - How data moves between components.
// - How different features communicate.
// - How the application can grow.

// WHY IS IT NECESSARY?

// Without proper design:
// - Files become confusing.
// - Code gets duplicated.
// - Debugging becomes difficult.
// - Changes can break other features.
// - Large applications become difficult to maintain.

// With proper design:
// - Code stays organised.
// - Components become reusable.
// - Development becomes easier.
// - Testing and debugging become easier.
// - Applications become scalable.

// Example:
// E-commerce → Login, Products, Cart, Wishlist, Checkout.

// 2. THREE MAIN ARCHITECTURE TYPES

// A) LAYERED ARCHITECTURE

// Files are organised according to their responsibility.

// src/
//   components/   → Reusable UI components.
//   pages/        → Application pages.
//   hooks/        → Custom hooks.
//   services/     → API calls.
//   store/        → Redux state.
//   utils/        → Helper functions.

// PROS:
// - Simple to understand.
// - Easy to start.
// - Good for small applications.

// CONS:
// - Related files are spread across folders.
// - Can become difficult to manage as the app grows.


// B) FEATURE-BASED ARCHITECTURE

// Files are organised according to application features.

// src/
//   features/
//     auth/
//       Login.jsx
//       authSlice.js
//       authService.js
//
//     products/
//       ProductList.jsx
//       productSlice.js
//       productService.js
//
//     cart/
//       Cart.jsx
//       cartSlice.js

// PROS:
// - Related files stay together.
// - Easy to add or remove features.
// - Easier to manage large applications.

// CONS:
// - Shared code needs a common location.
// - Requires good organisation.


// C) HYBRID ARCHITECTURE

// Combination of Layered + Feature-Based architecture.
// Feature-specific code stays together.
// Common code stays in shared folders.

// PROS:
// - Organised and reusable code.
// - Easy to maintain.
// - Suitable for medium and large applications.

// CONS:
// - Requires some initial planning.
// - Needs clear rules about where files belong.

// RECOMMENDATION:
// Hybrid architecture is a good practical choice
// for growing React applications.

// 3. RECOMMENDED HYBRID FOLDER STRUCTURE

// my-react-app/
// |
// ├── public/                 // Static files.
// |
// ├── src/
// |   |
// |   ├── app/
// |   |   ├── App.jsx         // Main application.
// |   |   ├── routes.jsx      // Application routes.
// |   |   └── store.js        // Redux store.
// |   |
// |   ├── features/
// |   |   ├── auth/
// |   |   |   ├── Login.jsx
// |   |   |   ├── authSlice.js
// |   |   |   └── authService.js
// |   |   |
// |   |   ├── products/
// |   |   |   ├── ProductList.jsx
// |   |   |   ├── ProductDetails.jsx
// |   |   |   ├── productSlice.js
// |   |   |   └── productService.js
// |   |   |
// |   |   └── cart/
// |   |       ├── Cart.jsx
// |   |       └── cartSlice.js
// |   |
// |   ├── components/         // Shared reusable components.
// |   |   ├── Navbar.jsx
// |   |   ├── Footer.jsx
// |   |   └── Button.jsx
// |   |
// |   ├── hooks/              // Shared custom hooks.
// |   ├── services/           // Shared API configuration.
// |   ├── utils/              // Common helper functions.
// |   ├── assets/             // Images, icons, fonts.
// |   ├── styles/             // Global CSS.
// |   └── main.jsx            // React entry point.
// |
// ├── .env                    // Environment variables.
// ├── package.json            // Dependencies and scripts.
// └── vite.config.js          // Vite configuration.


// 4. WHAT DOES EACH FOLDER DO?

// app/        → Main app setup, routing and store.
// features/   → Feature-specific UI, logic and API calls.
// components/ → Reusable components shared across features.
// hooks/      → Reusable custom React hooks.
// services/   → Shared API configuration and services.
// utils/      → Common helper functions.
// assets/     → Images, icons and fonts.
// styles/     → Global CSS.
// public/     → Static files.
// main.jsx    → Starts the React application.

// IMPORTANT:
// Feature-specific files → Keep inside their feature folder.
// Common reusable files  → Keep inside shared folders.


// 5. HOW DOES THE APPLICATION WORK?

// 1. main.jsx starts React.
// 2. App.jsx loads the main application.
// 3. Router decides which page to display.
// 4. Page loads the required components.
// 5. Components display the UI.
// 6. User performs an action.
// 7. State or API request gets updated.
// 8. React updates the UI.

// Example: Add to Cart

// User clicks Add to Cart.
//       ↓
// Button calls a function.
//       ↓
// Redux action gets dispatched.
//       ↓
// Reducer updates cart state.
//       ↓
// React detects the state change.
//       ↓
// Updated cart appears on the screen.


// 6. HOW TO ADD A NEW FEATURE?

// Example: Adding Wishlist.

// 1. Create features/wishlist/.
// 2. Create Wishlist.jsx for UI.
// 3. Create wishlistSlice.js if Redux is required.
// 4. Create wishlistService.js if API calls are required.
// 5. Add a route if it needs a separate page.
// 6. Connect the required components and state.
// 7. Handle loading, success and error states.
// 8. Test the feature.

// Keep everything related to Wishlist together.

// 7. IMPORTANT DESIGN RULES

// Separation of Concerns: Keep UI, API calls and business logic separate.

// Single Responsibility: Each component/function should have a clear purpose.

// Reusability: Avoid writing the same component repeatedly.

// State Management:
// useState     → Local component state.
// Context API  → Shared state between components.
// Redux Toolkit → Centralised application state.

// API Management: Keep API communication separate from UI.

// Scalability: Organise code so new features can be added easily.

// Security: Never trust frontend validation alone. Backend must independently verify permissions.


// 8. WHICH ARCHITECTURE SHOULD YOU CHOOSE?

// Small application: Layered architecture is usually sufficient.

// Medium application: Hybrid architecture is a good choice.

// Large application: Hybrid or feature-based architecture.

// There is NO compulsory folder structure. Choose according to project size and complexity.
