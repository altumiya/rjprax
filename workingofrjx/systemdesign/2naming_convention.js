// 1. NAMING CONVENTIONS

// COMPONENTS → PascalCase
// Good: Navbar.jsx, ProductCard.jsx, UserProfile.jsx
// Bad: navbar.jsx, productcard.jsx, user_profile.jsx

// PAGES → PascalCase
// Good: HomePage.jsx, LoginPage.jsx, ProductDetails.jsx

// CUSTOM HOOKS → camelCase starting with "use"
// Good: useAuth.js, useFetch.js, useCart.js
// Bad: authHook.js, fetchData.js

// FUNCTIONS → camelCase
// Good: getProducts(), calculateTotal()
// Bad: GetProducts(), calculate_total()

// VARIABLES → camelCase
// Good: userName, productList, totalPrice
// Bad: UserName, product_list, x

// CONSTANTS → UPPER_SNAKE_CASE (for fixed global values)
// Good: API_BASE_URL, MAX_ATTEMPTS
// Bad: apiBaseUrl (when following an uppercase global constant convention)

// EVENT HANDLERS → Usually start with handle
// Good: handleClick(), handleSubmit(), handleDelete()
// Callback props → Usually start with on
// Good: onClick, onSubmit, onDelete

// BOOLEAN VARIABLES → Use is, has, can, should
// Good: isLoading, hasError, canEdit
// Bad: loading, errorFlag, edit

// CONTEXT → Context name + Context
// Good: AuthContext.js, ThemeContext.js

// PROVIDER → Context name + Provider
// Good: AuthProvider.jsx, ThemeProvider.jsx

// REDUX FILES → Feature name + slice/service
// Good: authSlice.js, productSlice.js, authService.js

// CSS FILES → ComponentName.module.css
// Good: ProductCard.module.css

// FOLDERS → lowercase or kebab-case (be consistent)
// Good: features/, product-details/, components/
// Bad: Features/, ProductDetails/, COMPONENTS/

// 2. COMPONENT & FUNCTION RULES

// 1. Keep components small and focused.
// 2. Give each component one clear responsibility.
// 3. Reuse components instead of repeating code.
// 4. Use meaningful names.
// 5. Avoid unnecessarily long components.
// 6. Keep related logic together.
// 7. Prefer readable code over complicated shortcuts.

// GOOD:
// function ProductCard() {
//   return <h2>Mobile Phone</h2>;
// }

// BAD:
// function abc() {
//   return <h2>Mobile Phone</h2>;
// }

// 3. REACT RULES

// COMPONENTS:
// - Component names must start with an uppercase letter.
// - Components should return JSX.
// - Avoid defining components inside other components unnecessarily.

// JSX:
// - Use className instead of class.
// - Use htmlFor instead of for.
// - Use {} to insert JavaScript expressions.
// - Return one parent element or use a Fragment.

// HOOKS:
// - Call hooks only at the top level.
// - Call hooks only inside React components or custom hooks.
// - Don't call hooks inside loops, conditions or nested functions.
// - Custom hooks must start with "use".

// STATE:
// - Never directly modify React state.
// - Use the state setter or an appropriate reducer.
// - Keep state as close as possible to where it is needed.
// - Avoid storing values that can be calculated from existing state.

// LISTS:
// - Use a unique, stable key for each list item.
// - Prefer database IDs over array indexes.
// - Avoid index as key when list items can be reordered or removed.

// PROPS:
// - Pass data through props.
// - Don't modify props.
// - Use descriptive prop names.
// - Use callbacks to communicate child events to parents.

// EFFECTS:
// - Use useEffect for synchronising with external systems.
// - Don't use useEffect unnecessarily for simple calculations.
// - Clean up subscriptions, timers and event listeners when needed.


// 4. GOOD PRACTICES vs BAD PRACTICES

// 1. NAMING

// GOOD:
// const totalPrice = 500;

// BAD:
// const tp = 500;

// WHY: Meaningful names make code easier to understand.


// 2. STATE UPDATES

// GOOD:
// setCount(prev => prev + 1);

// BAD:
// count = count + 1;

// WHY: React state should be updated through its setter.


// 3. COMPONENT REUSABILITY

// GOOD:
// <Button label="Login" />
// <Button label="Register" />

// BAD:
// Creating separate, almost identical button components for every page without a good reason.

// WHY: Reusable components reduce duplication.


// 4. API CALLS

// GOOD:
// Keep shared API logic inside services/.

// BAD:
// Repeating the same API configuration in many components.

// WHY: Centralised API logic is easier to maintain.


// 5. STATE MANAGEMENT

// GOOD:
// useState for local state.
// Redux/Context when shared state requires it.

// BAD:
// Putting every small state inside Redux.

// WHY: Avoid unnecessary complexity.


// 6. CONDITIONAL RENDERING

// GOOD:
// {isLoading ? <Loader /> : <ProductList />}

// BAD:
// Writing complicated nested conditions everywhere.

// WHY: Keep rendering logic readable.


// 7. LIST KEYS

// GOOD:
// products.map(product => (
//   <ProductCard key={product._id} product={product} />
// ))

// BAD:
// products.map((product, index) => (
//   <ProductCard key={index} product={product} />
// ))

// WHY: Stable keys help React identify list items correctly.
// Note: Index keys can be acceptable for static, unchanging lists.


// 8. ERROR HANDLING

// GOOD:
// Handle loading, success and error states.

// BAD:
// Assume every API request will succeed.

// WHY: Applications must handle failures.


// 9. CODE ORGANISATION

// GOOD:
// Keep product-related files inside features/products/.

// BAD:
// Put every file inside one huge components/ folder.

// WHY: Related code becomes easier to find.


// 10. SECURITY

// GOOD:
// Validate data on frontend and backend.

// BAD:
// Trust frontend validation as complete security.

// WHY: Frontend code can be modified by users.

// 5. IMPORTANT ARCHITECTURE RULES

// DRY:
// Don't Repeat Yourself.
// Avoid unnecessary code duplication.

// KISS:
// Keep It Simple.
// Don't make simple problems unnecessarily complicated.

// SINGLE RESPONSIBILITY:
// One component/function should have one clear purpose.

// SEPARATION OF CONCERNS:
// Keep UI, business logic and API communication organised.

// REUSABILITY:
// Reuse common components and functions.

// CONSISTENCY:
// Follow the same naming and coding style throughout.

// MODULARITY:
// Divide the application into manageable independent parts.

// SCALABILITY:
// Design code so new features can be added easily.


// 6. CODE QUALITY & MAINTENANCE

// ESLint → Finds code quality and potential errors.
// Prettier → Formats code consistently.
// React DevTools → Inspects components and React state.
// Error Boundaries → Handle rendering errors in component trees.
// Testing → Check whether components and features work correctly.

// TEST FILE NAMING:
// ProductCard.test.jsx
// authService.test.js

// COMMENTS:
// Explain WHY something is done when the reason isn't obvious.
// Avoid comments that simply repeat what the code already says.

// IMPORTS:
// Keep imports organised consistently.
// Example order:
// 1. External packages.
// 2. Internal components/features.
// 3. Styles and assets.

// EXPORTS:
// Use named or default exports consistently. Don't mix them unnecessarily.

// 7. FINAL GOLDEN RULES

// 1. Meaningful names.
// 2. Small and reusable components.
// 3. Consistent folder and file structure.
// 4. No direct state mutation.
// 5. No unnecessary global state.
// 6. No unnecessary useEffect.
// 7. No duplicate code.
// 8. Handle API errors.
// 9. Use stable keys in lists.
// 10. Keep UI and business logic organised.
// 11. Follow accessibility practices.
// 12. Write code that other developers can understand.

// FINAL INTERVIEW ANSWER:

// In React, I follow consistent naming conventions, component reusability, separation of concerns and
// single responsibility principles. I keep feature-related files together, avoid unnecessary global state, handle
// API errors properly and write maintainable, scalable code.

// Remember:
// GOOD CODE = Readable + Reusable + Maintainable.
