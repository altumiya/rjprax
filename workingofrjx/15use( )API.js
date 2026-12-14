/*
                REACT 19: use() API

1. WHAT IS use() API?

   - use() is a React API introduced in React 19.
   - It allows us to read values from resources.
   - It can read:
       1. Promises (asynchronous data)
       2. Context values

   - It works with Suspense and Error Boundaries.

   IMPORT:

   import { use } from "react";

   IMPORTANT:
   use() is technically an API, not a regular Hook.
   Unlike other hooks, it can be called inside conditions and loops.

                2. WHY DO WE NEED use()?

   Traditionally, we fetch API data using useEffect.

   useEffect:
   - Fetches data after component renders.
   - We manually manage loading state.
   - We manually manage error state.

   use():
   - Reads a Promise directly.
   - Suspends the component while data is loading.
   - Works with Suspense for loading UI.
   - Works with Error Boundaries for errors.

   SIMPLE DIFFERENCE:

   useEffect = Manually manage API loading.

   use() = Read a Promise using React's Suspense system.

                3. WHAT IS A PROMISE?

   A Promise represents a future result.

   It has three states:

   PENDING:
   - Data is still loading.

   FULFILLED:
   - Data received successfully.

   REJECTED:
   - Something went wrong.

   Example:

   const myPromise = fetch("/api/users");

   This returns a Promise.

   use(myPromise):
   - If pending, component suspends.
   - If fulfilled, returns resolved value.
   - If rejected, sends error to Error Boundary.

   IMPORTANT:
   use() reads a Promise.
   It does not itself make an API request.

                4. BASIC use() EXAMPLE

   Suppose we already have a Promise.

*/

import { use, Suspense } from "react";

const myPromise = new Promise((resolve) => {

    setTimeout(() => {

        resolve("Hello Altaf!");

    }, 2000);

});

function Message() {

    const result = use(myPromise);

    return <h1>{result}</h1>;

}

function App() {

    return (

        <Suspense fallback={<h2>Loading...</h2>}>

            <Message />

        </Suspense>

    );

}

/*
   UNDERSTAND:

   myPromise:
   - Returns data after 2 seconds.

   use(myPromise):
   - Reads the Promise result.

   Suspense:
   - Displays Loading while Promise is pending.

   After 2 seconds:
   - Promise resolves.
   - React renders Message.
   - Hello Altaf appears.

   IMPORTANT:
   Promise must be cached/stable.Do not create a new Promise on every render.

                5. WHAT IS SUSPENSE?

   Suspense is a React component.

   It displays fallback UI while its children are waiting for something.

   SYNTAX:

   <Suspense fallback={<Loading />}>

       <MyComponent />

   </Suspense>

   Example:

   <Suspense fallback={<h2>Please wait...</h2>}>

       <Users />

   </Suspense>

   IMPORTANT:

   Suspense does not fetch API data itself.

   It waits for supported asynchronous operations.

   Suspense supports:
   - use() reading a Promise.
   - React.lazy() component loading.
   - Suspense-enabled frameworks and libraries.

   It does NOT automatically detect normal fetch() requests inside useEffect.

                6. FETCH API USING use()

   Let's fetch users from an API.

   IMPORTANT:
   Create the Promise outside component rendering.Reuse the same Promise.

*/

import { use, Suspense } from "react";

// STEP 1: Create API Promise.

function fetchUsers() {

    return fetch(
        "https://jsonplaceholder.typicode.com/users"
    ).then(response => {

        if (!response.ok) {
            throw new Error("Failed to fetch users");
        }

        return response.json();

    });

}

// STEP 2: Create Promise once.

const usersPromise = fetchUsers();

// STEP 3: Read Promise using use().

function Users() {

    const users = use(usersPromise);

    return (

        <div>

            <h1>Users List</h1>

            {users.map(user => (

                <div key={user.id}>

                    <h3>{user.name}</h3>

                    <p>{user.email}</p>

                </div>

            ))}

        </div>

    );

}

// STEP 4: Wrap with Suspense.

function App() {

    return (

        <Suspense fallback={<h2>Loading Users...</h2>}>

            <Users />

        </Suspense>

    );

}

/*
   FLOW:

   App renders
       |
       v
   Suspense renders Users
       |
       v
   use(usersPromise)
       |
       v
   Promise pending?
       |
       YES
       |
       v
   Show Loading Users...
       |
       v
   Promise resolves
       |
       v
   Display users

                7. WHAT IS ERROR BOUNDARY?

   Error Boundary catches rendering errors in child components, including rejected Promises read by use().

   Suspense handles loading.

   Error Boundary handles errors.

   IMPORTANT:
   Normal try/catch cannot catch errors thrown by use() during rendering.

   We use an Error Boundary instead.

   Install:

   npm install react-error-boundary

   EXAMPLE:

*/

import { ErrorBoundary } from "react-error-boundary";

function ErrorFallback({ error, resetErrorBoundary }) {

    return (

        <div>

            <h2>Something went wrong!</h2>

            <p>{error.message}</p>

            <button onClick={resetErrorBoundary}>
                Try Again
            </button>

        </div>

    );

}

function App() {

    return (

        <ErrorBoundary FallbackComponent={ErrorFallback}>

            <Suspense fallback={<h2>Loading...</h2>}>

                <Users />

            </Suspense>

        </ErrorBoundary>

    );

}

/*
   UNDERSTAND:

   Suspense:
   - Shows loading UI.

   ErrorBoundary:
   - Shows error UI.

   Try Again:
   - Resets the Error Boundary.
   - To retry a failed API request, the Promise must also be recreated or refreshed by your data layer.

   IMPORTANT:
   Error Boundaries do not catch every kind of error.
   For example, ordinary event-handler errors need their own error handling.

                8. use() WITH CONTEXT API

   use() can also read Context values.

   Traditionally:

   const theme = useContext(ThemeContext);

   Using use():

   const theme = use(ThemeContext);

   EXAMPLE:

*/

import { createContext, use } from "react";

const ThemeContext = createContext("light");

function Header() {

    const theme = use(ThemeContext);

    return <h1>Current Theme: {theme}</h1>;

}

function App() {

    return (

        <ThemeContext value="dark">

            <Header />

        </ThemeContext>

    );

}

/*
   OUTPUT:

   Current Theme: dark

   IMPORTANT:

   useContext(Context)
   - Reads context.

   use(Context)
   - Also reads context.

   ADVANTAGE OF use():

   Unlike useContext(), use() can be called conditionally or inside loops.

   Example:

   function Header({ show }) {

       if (show) {

           const theme = use(ThemeContext);

           return <h1>{theme}</h1>;

       }

       return null;

   }

                9. use() VS useContext()

   useContext():

   - Reads Context.
   - Must follow normal Hook calling rules.
   - Cannot be called inside conditions or loops.

   use():

   - Reads Context.
   - Reads Promises.
   - Can be called inside conditions and loops.

   IMPORTANT:
   use() does not replace useContext in every situation.
   Both are valid.

                10. use() VS useEffect()

   useEffect:

   - Fetches data after rendering.
   - Requires useState for storing data.
   - Requires loading and error management.
   - Commonly used for client-side API requests.

   use():

   - Reads an existing Promise.
   - Suspends while Promise is pending.
   - Uses Suspense for loading UI.
   - Uses Error Boundary for rejected Promises.

   IMPORTANT:

   useEffect does not automatically work with Suspense.

   use() works with Suspense when reading a supported, stable Promise.


                11. IMPORTANT: PROMISE CACHING

   This is one of the most important concepts.

   WRONG:

   function Users() {

       const users = use(
           fetch("/api/users").then(res => res.json())
       );

       return <div>...</div>;

   }

   WHY WRONG?

   - Every render creates a new Promise.
   - React suspends.
   - React retries rendering.
   - Another Promise gets created.
   - Loading can repeat endlessly.

   CORRECT:

   Create Promise outside component rendering or use a Suspense-compatible cache/framework.

   Example:

   const usersPromise = fetchUsers();

   function Users() {

       const users = use(usersPromise);

       return <div>...</div>;

   }

   IMPORTANT:
   Promise identity must remain stable between renders.

   For different URLs or changing IDs, use a proper cache or a framework/data layer that manages Promises.

                12. use() WITH DYNAMIC API DATA

   Suppose we want to fetch a particular user.

   URL:

   /api/users/10

   We should create/retrieve a Promise for that ID through a cache or data-fetching layer.

   Example concept:

   const userPromise = getUserPromise(10);

   function User({ userPromise }) {

       const user = use(userPromise);

       return <h2>{user.name}</h2>;

   }

   IMPORTANT:
   getUserPromise() should return the same cached Promise for the same request until you intentionally refresh it.

   Do not create a new Promise directly during rendering.


                13. use() INSIDE LOOPS

   Unlike regular Hooks, use() can be used in loops.

   Example:

   function UserNames({ promises }) {

       return (

           <div>

               {promises.map((promise, index) => {

                   const user = use(promise);

                   return (
                       <h3 key={index}>{user.name}</h3>
                   );

               })}

           </div>

       );

   }

   IMPORTANT:
   Every Promise must be stable and cached.

   Also, if any Promise is pending, the component suspends until the required data is ready.

   For independent loading experiences, use separate Suspense boundaries around separate components.

                14. IMPORTANT MISTAKES

   1. Thinking use() is useAPI.
      - Correct name is React use() API.

   2. Thinking use() fetches data itself.
      - It reads a Promise.

   3. Creating Promise inside component rendering.
      - Can cause uncached Promise warnings.

   4. Forgetting Suspense.
      - Pending Promise needs a Suspense boundary.

   5. Forgetting Error Boundary.
      - Rejected Promise needs error handling.

   6. Using try/catch around use().
      - Use Error Boundary instead.

   7. Thinking Suspense handles useEffect requests.
      - It does not automatically handle them.

   8. Thinking use() is only for API requests.
      - It can also read Context.

   9. Thinking use() follows all normal Hook rules.
      - It can be called conditionally and in loops.

   10. Thinking Error Boundary automatically retries API.
       - The failed Promise must also be refreshed.

                15. use() VS REACT LAZY
   React.lazy():

   - Used for lazy-loading components.
   - Loads component code only when required.
   - Works with Suspense.

   use():

   - Reads a Promise or Context.
   - Can suspend while Promise is pending.

   BOTH:
   - Work with Suspense.
   - Can display fallback UI.

   EXAMPLE:

   const Dashboard = lazy(() => import("./Dashboard"));

   <Suspense fallback={<h2>Loading Page...</h2>}>

       <Dashboard />

   </Suspense>

                16. INTERVIEW QUESTIONS

   Q. What is use() in React?

   It is a React API used to read resources such as Promises and Context.

   Q. When was it introduced?

   React 19.

   Q. Does use() fetch API data?

   No. It reads a Promise that represents asynchronous data.

   Q. What is Suspense?

   A React component that displays fallback UI while its children are waiting for supported resources.

   Q. What is Error Boundary?

   A component that catches rendering errors in its descendant components.

   Q. Can use() be called inside conditions?

   Yes, unlike regular Hooks.

   Q. Can use() be used with Context?

   Yes.

   Q. Why must Promises be cached?

   To ensure the same Promise is reused across renders instead of creating a new Promise repeatedly.

   Q. Difference between use() and useEffect()?

   use() reads a Promise and integrates with Suspense.
   useEffect() runs side effects after rendering.

   Q. Can we use try/catch with use()?

   No. Use an Error Boundary to handle rejected Promises.

                    FINAL SUMMARY

   use():
   Reads Promise or Context.

   Suspense:
   Handles loading UI.

   Error Boundary:
   Handles rendering errors and rejected Promises.

   Promise:
   Represents future asynchronous data.

   Promise caching:
   Reuses the same Promise across renders.

   useEffect:
   Traditional way to perform API fetching.

   React.lazy:
   Lazy-loads components.

   REMEMBER:

   use() = READ DATA

   Suspense = SHOW LOADING

   ERROR BOUNDARY = SHOW ERROR

   PROMISE = FUTURE RESULT

   CACHE = REUSE PROMISE

*/
