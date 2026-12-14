/*
API + FETCH API + CRUD OPERATIONS IN REACT

1. WHAT IS AN API?

   API = Application Programming Interface.

   - API allows two applications to communicate.
   - React frontend needs data from the backend.
   - API acts as a bridge between React and the backend.

   Example:

   React Frontend  --->  API Request  --->  Node/Express Backend
   React Frontend  <---  API Response <---  Node/Express Backend

   React = Displays data.
   API = Connects applications.
   Backend = Processes requests and business logic.
   Database = Stores data.

2. WHAT IS AN API ENDPOINT?

   - An endpoint is a specific URL where we send requests.
   - Every endpoint performs a particular operation.

   Example:

   GET    /api/users          // Get all users
   GET    /api/users/10       // Get one user
   POST   /api/users          // Create a user
   PUT    /api/users/10       // Replace a user
   PATCH  /api/users/10       // Update selected fields
   DELETE /api/users/10       // Delete a user

   BASE URL:
   http://localhost:8000

   COMPLETE API URL:
   http://localhost:8000/api/users

3. WHAT IS FETCH API?

   - Fetch is a built-in JavaScript function.
   - It sends HTTP requests to APIs.
   - It receives responses from the server.
   - It returns a Promise.
   - We generally use async/await with fetch.

   SYNTAX:

   fetch("API_URL")
     .then(response => response.json())
     .then(data => console.log(data))
     .catch(error => console.log(error));

   OR:

   async function getData() {
       const response = await fetch("API_URL");
       const data = await response.json();
       console.log(data);
   }

   IMPORTANT:
   fetch() does not automatically convert the response into JSON.
   We use response.json() to read and parse JSON data.

4. WHAT IS JSON?

   JSON = JavaScript Object Notation.

   - A common format for exchanging data between frontend and backend.
   - Easy for humans and computers to understand.

   Example JSON:

   {
       "name": "Altaf",
       "age": 30,
       "active": true
   }

   IMPORTANT:
   JSON keys and string values use double quotes.

   JavaScript object:

   const user = {
       name: "Altaf",
       age: 30
   };

   JavaScript object TO JSON string:

   JSON.stringify(user);

   JSON string TO JavaScript object:

   JSON.parse(jsonData);

   In Fetch:

   response.json() = Reads response body and parses JSON.
   JSON.stringify() = Converts JavaScript data into JSON string.


5. HTTP METHODS

   GET:
   - Used to READ data.
   - Example: Display all users.

   POST:
   - Used to CREATE new data.
   - Example: Register a new user.

   PUT:
   - Used to REPLACE an existing resource.
   - Usually sends the complete updated resource.

   PATCH:
   - Used to UPDATE selected fields.
   - Example: Change only username.

   DELETE:
   - Used to DELETE data.
   - Example: Remove a user.

   IMPORTANT:
   GET = Read
   POST = Create
   PUT = Replace
   PATCH = Partial update
   DELETE = Remove


         6. DISPLAY DATA IN REACT

   REQUIREMENTS:

   - useState: Store API data.
   - useEffect: Fetch data when component loads.
   - fetch: Send API request.
   - map(): Display multiple records.

   EXAMPLE:

   import React, { useEffect, useState } from "react";

   function Users() {

       const [users, setUsers] = useState([]);
       const [loading, setLoading] = useState(false);
       const [error, setError] = useState("");

       useEffect(() => {
           getUsers();
       }, []);

       async function getUsers() {

           try {

               setLoading(true);
               setError("");

               const response = await fetch(
                   "http://localhost:8000/api/users"
               );

               // Fetch does NOT automatically throw errors
               // for HTTP errors like 404 or 500.

               if (!response.ok) {
                   throw new Error("Failed to fetch users");
               }

               const data = await response.json();

               setUsers(data);

           } catch (error) {

               console.log(error);
               setError(error.message);

           } finally {

               // Runs whether request succeeds or fails.
               setLoading(false);

           }
       }

       if (loading) return <h2>Loading...</h2>;

       if (error) return <h2>{error}</h2>;

       return (

           <div>

               <h1>Users List</h1>

               {users.map((user) => (

                   <div key={user._id}>

                       <h3>{user.name}</h3>
                       <p>{user.email}</p>

                   </div>

               ))}

           </div>

       );
   }

   export default Users;


   UNDERSTAND:

   useEffect(() => {}, [])
   - Runs after the component initially mounts.
   - Useful for fetching initial data.

   useState([])
   - Stores the API response.

   setUsers(data)
   - Updates state with API data.
   - React re-renders the component.

   map()
   - Loops through the array.
   - Creates UI for every user.

   key={user._id}
   - Gives every list item a unique identity.
   - Helps React identify items during updates.

   LOADING:
   - Shows something while API request is running.

   ERROR:
   - Shows an error if the request fails.

   FINALLY:
   - Executes whether the request succeeds or fails.


                  7. CREATE DATA (POST)

   Example: Submit a registration form.

   import { useState } from "react";

   function AddUser() {

       const [name, setName] = useState("");
       const [email, setEmail] = useState("");

       async function addUser(e) {

           e.preventDefault();

           try {

               const response = await fetch(
                   "http://localhost:8000/api/users",
                   {
                       method: "POST",

                       headers: {
                           "Content-Type": "application/json"
                       },

                       body: JSON.stringify({
                           name: name,
                           email: email
                       })
                   }
               );

               if (!response.ok) {
                   throw new Error("User creation failed");
               }

               const data = await response.json();

               console.log(data);

               alert("User created successfully");

               setName("");
               setEmail("");

           } catch (error) {

               console.log(error);

           }
       }

       return (

           <form onSubmit={addUser}>

               <input
                   type="text"
                   placeholder="Enter name"
                   value={name}
                   onChange={(e) => setName(e.target.value)}
               />

               <input
                   type="email"
                   placeholder="Enter email"
                   value={email}
                   onChange={(e) => setEmail(e.target.value)}
               />

               <button type="submit">
                   Add User
               </button>

           </form>

       );
   }

   export default AddUser;


   IMPORTANT:

   method: "POST"
   - Tells backend we want to create data.

   headers:
   - Provides information about the request.

   Content-Type: application/json
   - Tells backend that we are sending JSON data.

   body:
   - Contains the actual data we want to send.

   JSON.stringify()
   - Converts JavaScript object into JSON string.

   e.preventDefault()
   - Stops the browser's default form submission.
   - Prevents the page from refreshing.


                  8. UPDATE DATA (PUT/PATCH)

   Example: Update an existing user.

   async function updateUser(id) {

       try {

           const response = await fetch(
               `http://localhost:8000/api/users/${id}`,
               {
                   method: "PATCH",

                   headers: {
                       "Content-Type": "application/json"
                   },

                   body: JSON.stringify({
                       name: "Updated Altaf"
                   })
               }
           );

           if (!response.ok) {
               throw new Error("Update failed");
           }

           const data = await response.json();

           console.log(data);

       } catch (error) {

           console.log(error);

       }

   }

   UNDERSTAND:

   ${id}
   - Dynamically inserts the user's ID into the URL.

   PATCH
   - Updates only the provided field.

   PUT
   - Generally replaces the complete resource.

   Example:

   PATCH:
   { "name": "Altaf" }

   PUT:
   { "name": "Altaf", "email": "altaf@gmail.com" }


                  9. EDIT DATA IN REACT

   IMPORTANT DIFFERENCE:

   EDIT:
   - Allows the user to change existing information.
   - Usually fills a form with existing data.

   UPDATE:
   - Sends the changed information to the backend.
   - Backend saves the changes in the database.

   EXAMPLE:

   const [users, setUsers] = useState([]);

   const [editId, setEditId] = useState(null);

   const [name, setName] = useState("");

   // When user clicks EDIT:

   function handleEdit(user) {

       setEditId(user._id);

       setName(user.name);

   }

   // When user clicks UPDATE:

   async function handleUpdate() {

       try {

           const response = await fetch(
               `http://localhost:8000/api/users/${editId}`,
               {
                   method: "PATCH",

                   headers: {
                       "Content-Type": "application/json"
                   },

                   body: JSON.stringify({
                       name: name
                   })
               }
           );

           if (!response.ok) {
               throw new Error("Update failed");
           }

           const updatedUser = await response.json();

           // Update the existing user in React state.
           setUsers(prevUsers =>
               prevUsers.map(user =>
                   user._id === editId
                       ? updatedUser
                       : user
               )
           );

           setEditId(null);
           setName("");

       } catch (error) {

           console.log(error);

       }
   }

   // JSX:

   {users.map(user => (

       <div key={user._id}>

           <h3>{user.name}</h3>

           <button onClick={() => handleEdit(user)}>
               Edit
           </button>

       </div>

   ))}

   <input
       value={name}
       onChange={(e) => setName(e.target.value)}
   />

   <button onClick={handleUpdate}>
       Update
   </button>


   IMPORTANT:

   setEditId(user._id)
   - Remembers which user we are editing.

   setName(user.name)
   - Fills input with existing name.

   map()
   - Finds the matching user and replaces it.
   - Other users remain unchanged.

   WHY NOT DIRECTLY CHANGE THE ARRAY?

   WRONG:

   users[0].name = "New Name";

   CORRECT:

   setUsers(prev =>
       prev.map(user =>
           user._id === editId
               ? { ...user, name: "New Name" }
               : user
       )
   );

   NEVER MUTATE REACT STATE DIRECTLY.

                    10. DELETE DATA

   async function deleteUser(id) {

       try {

           const response = await fetch(
               `http://localhost:8000/api/users/${id}`,
               {
                   method: "DELETE"
               }
           );

           if (!response.ok) {
               throw new Error("Delete failed");
           }

           // Remove deleted user from React state.

           setUsers(prevUsers =>
               prevUsers.filter(user => user._id !== id)
           );

       } catch (error) {

           console.log(error);

       }
   }

   JSX:

   <button onClick={() => deleteUser(user._id)}>
       Delete
   </button>

   filter():
   - Creates a new array.
   - Keeps users whose IDs do not match.
   - Removes the deleted user from the UI.

   IMPORTANT:
   - Backend deletes the actual database record.
   - React state update removes it from the screen.
   - Both operations are different.


                11. COMPLETE CRUD MEANING

   CRUD = Four basic database operations.

   CREATE = POST
   READ   = GET
   UPDATE = PUT / PATCH
   DELETE = DELETE

   Example:

   Add User      = CREATE
   Display Users = READ
   Edit User     = UPDATE
   Remove User   = DELETE

   These four operations are used in almost every
   real-world MERN application.


              12. HTTP STATUS CODES

   Status codes tell us what happened to our request.

   200 = OK (Request successful)
   201 = Created (New data created)
   204 = No Content (Successful, no response body)
   400 = Bad Request (Invalid request/data)
   401 = Unauthorized (Authentication required/invalid)
   403 = Forbidden (Permission denied)
   404 = Not Found (Resource or route not found)
   409 = Conflict (Duplicate or conflicting data)
   422 = Unprocessable Content (Validation failed)
   429 = Too Many Requests (Rate limit exceeded)
   500 = Internal Server Error
   502 = Bad Gateway
   503 = Service Unavailable

   IMPORTANT:

   response.ok
   - Returns true for HTTP status codes 200-299.
   - Returns false for other HTTP status codes.

   response.status
   - Gives the actual status code.

   Example:

   if (!response.ok) {
       console.log(response.status);
   }

   IMPORTANT:
   Fetch does NOT automatically throw an error for 404 or 500.
   You must check response.ok yourself.


                  13. ERROR HANDLING

   Three important types of errors:

   1. NETWORK ERROR

      - Server is not running.
      - Internet connection problem.
      - Request blocked by CORS.
      - DNS or connection problem.

      Fetch generally rejects its Promise.

   2. HTTP ERROR

      - 400 Bad Request.
      - 401 Unauthorized.
      - 404 Not Found.
      - 500 Internal Server Error.

      Fetch usually still resolves.
      Check response.ok or response.status.

   3. JAVASCRIPT ERROR

      - Incorrect variable.
      - Undefined property.
      - Incorrect function.
      - JSON parsing error.

      try/catch helps catch errors.

   EXAMPLE:

   try {

       const response = await fetch(API_URL);

       if (!response.ok) {
           throw new Error(`HTTP Error: ${response.status}`);
       }

       const data = await response.json();

   } catch (error) {

       console.log("Something went wrong:", error.message);

   }

   IMPORTANT:
   try/catch does not automatically detect HTTP errors.
   We must manually throw an error when response.ok is false.


                  14. DEBUGGING API

   When API is not working, check these:

   1. BROWSER CONSOLE

      - Press F12.
      - Open Console.
      - Check JavaScript errors.

   2. NETWORK TAB

      - Press F12.
      - Open Network.
      - Select Fetch/XHR.
      - Check API request.

      Check:

      Request URL
      Request Method
      Status Code
      Request Headers
      Request Payload
      Response
      Timing

   3. BACKEND TERMINAL

      - Check Node.js errors.
      - Check server logs.
      - Check database errors.

   4. API URL

      - Is the URL correct?
      - Is the port correct?
      - Is the backend running?
      - Is the route correct?

   5. REQUEST METHOD

      - Are you using GET instead of POST?
      - Is the backend expecting PATCH or PUT?

   6. REQUEST BODY

      - Is JSON.stringify() used?
      - Are the correct fields being sent?

   7. HEADERS

      - Is Content-Type correct?
      - Is Authorization token present if required?

   8. BACKEND ROUTE

      - Does the endpoint exist?
      - Is the route mounted correctly?
      - Is the controller working?

   9. DATABASE

      - Is MongoDB connected?
      - Does the document exist?
      - Is the ID valid?

   10. CORS

      - Is the backend allowing requests from React's origin?

   IMPORTANT:
   React running on port 5173 and Express running on 8000 are different origins.

   Backend may need CORS configuration.


                    15. WHAT IS CORS?

   CORS = Cross-Origin Resource Sharing.

   - Browser security mechanism.
   - Controls which origins can access a server's resources.

   Example:

   React:
   http://localhost:5173

   Express:
   http://localhost:8000

   Different ports = Different origins.

   Backend must allow the React origin.

   EXPRESS EXAMPLE:

   import cors from "cors";

   app.use(cors({
       origin: "http://localhost:5173"
   }));

   IMPORTANT:
   CORS is configured on the BACKEND, not fixed by React.

   Do not use unrestricted CORS in production
   when your application needs restricted access.


                16. REACT ROUTES AND PAGES

   WHAT IS A PAGE?

   - A page is a React component representing a screen.
   - Example: Home, About, Users, Contact.

   WHAT IS ROUTING?

   - Routing decides which component to display
     based on the URL.

   Example:

   /             = Home page
   /about        = About page
   /users        = Users page
   /users/10     = Particular user page
   /users/edit/10 = Edit user page

   React Router handles frontend navigation.

   API routes handle backend data operations.

   VERY IMPORTANT DIFFERENCE:

   FRONTEND ROUTE:

   /users

   - Displays Users.jsx component.
   - Handles navigation and UI.

   BACKEND API ROUTE:

   /api/users

   - Fetches user data.
   - Connects to backend logic and database.

   They are NOT the same thing.


                17. CONNECT API WITH ROUTER

   Example folder structure:

   src/
     components/
       Header.jsx
       Footer.jsx

     pages/
       Home.jsx
       Users.jsx
       AddUser.jsx
       EditUser.jsx

     App.jsx
     main.jsx

   App.jsx:

   import { BrowserRouter, Routes, Route } from "react-router-dom";

   import Home from "./pages/Home";
   import Users from "./pages/Users";
   import AddUser from "./pages/AddUser";
   import EditUser from "./pages/EditUser";

   function App() {

       return (

           <BrowserRouter>

               <Routes>

                   <Route path="/" element={<Home />} />

                   <Route path="/users" element={<Users />} />

                   <Route path="/users/add" element={<AddUser />} />

                   <Route path="/users/edit/:id" element={<EditUser />} />

               </Routes>

           </BrowserRouter>

       );

   }

   export default App;


                18. USEPARAMS WITH API

   useParams() reads dynamic values from the URL.

   Example:

   URL:
   /users/edit/123

   Route:

   <Route path="/users/edit/:id" element={<EditUser />} />

   Inside EditUser.jsx:

   import { useParams } from "react-router-dom";

   const { id } = useParams();

   Now id = "123".

   Use this ID to fetch a particular user.

   EXAMPLE:

   const { id } = useParams();

   useEffect(() => {

       async function getUser() {

           const response = await fetch(
               `http://localhost:8000/api/users/${id}`
           );

           if (!response.ok) {
               throw new Error("User not found");
           }

           const data = await response.json();

           setName(data.name);

       }

       getUser().catch(error => console.log(error));

   }, [id]);

   IMPORTANT:

   /:id = Dynamic route parameter.

   useParams() = Reads that parameter.

   ${id} = Inserts the ID into API URL.


                  19. NAVIGATE BETWEEN PAGES

   useNavigate() allows programmatic navigation.

   Example:

   import { useNavigate } from "react-router-dom";

   const navigate = useNavigate();

   After successful creation:

   navigate("/users");

   After clicking cancel:

   navigate("/users");

   Link:

   import { Link } from "react-router-dom";

   <Link to="/users">View Users</Link>

   IMPORTANT:

   Link = Navigate using a link.

   useNavigate = Navigate using JavaScript.

   navigate("/users")
   - Changes the frontend page.
   - Does not automatically make an API request.

                  20. AXIOS VS FETCH

   Both are used to communicate with APIs.

   FETCH:

   - Built into JavaScript.
   - No installation required.
   - Requires response.json() for JSON.
   - HTTP errors need manual checking.

   AXIOS:

   - External HTTP client library.
   - Must be installed.

   npm install axios

   FETCH EXAMPLE:

   const response = await fetch(API_URL);

   if (!response.ok) {
       throw new Error("Request failed");
   }

   const data = await response.json();

   AXIOS EXAMPLE:

   import axios from "axios";

   const response = await axios.get(API_URL);

   const data = response.data;

   IMPORTANT DIFFERENCES:

   Fetch:
   response.json() gives parsed JSON.

   Axios:
   response.data contains parsed response data.

   Fetch:
   Does not reject automatically for HTTP 404/500.

   Axios:
   Rejects the request Promise for non-2xx responses
   by default.

   Both support:
   GET, POST, PUT, PATCH, DELETE.


                  21. API WITH ENVIRONMENT VARIABLES

   NEVER repeat your backend URL everywhere.

   Instead, store it in an environment variable.

   VITE PROJECT:

   .env:

   VITE_API_URL=http://localhost:8000/api

   USE IN REACT:

   const API_URL = import.meta.env.VITE_API_URL;

   FETCH:

   fetch(`${API_URL}/users`);

   BENEFITS:

   - Easy to change API URL.
   - Separate development and production URLs.
   - Cleaner code.
   - Avoid repeating URLs.

   IMPORTANT:

   Vite environment variables exposed to frontend must use the VITE_ prefix.

   NEVER store passwords, private API keys or secrets in frontend environment variables.

   Anything bundled into frontend code can be viewed by users.

   Restart Vite after changing .env files.


                  22. ASYNC / AWAIT

   API requests take time.

   JavaScript should not wait by blocking the entire application.

   Promise:
   - Represents a future result.
   - Can be pending, fulfilled or rejected.

   async:
   - Makes a function return a Promise.

   await:
   - Waits for a Promise to settle inside an async function.
   - Gives us its fulfilled result.
   - Allows errors to be handled with try/catch.

   EXAMPLE:

   async function getUsers() {

       const response = await fetch(API_URL);

       const data = await response.json();

       console.log(data);

   }

   IMPORTANT:
   await does not block the entire JavaScript application.
   It pauses that async function until the Promise settles.


                  23. IMPORTANT API CONCEPTS

   REQUEST:
   - What frontend sends to backend.

   RESPONSE:
   - What backend sends back to frontend.

   REQUEST HEADERS:
   - Additional information about the request.
   - Example: Content-Type, Authorization.

   REQUEST BODY:
   - Data sent to backend.
   - Mostly used with POST, PUT and PATCH.

   QUERY PARAMETERS:
   - Additional information in URL.
   - Example:

     /api/users?page=1&limit=10

   PATH PARAMETERS:
   - Values included in the URL path.
   - Example:

     /api/users/123

   AUTHENTICATION:
   - Checks who the user is.
   - Example: JWT authentication.

   AUTHORIZATION:
   - Checks what the user is allowed to do.
   - Example: Admin can delete users.

   TOKEN:
   - Used to prove authentication in many systems.

   BEARER TOKEN EXAMPLE:

   headers: {
       Authorization: `Bearer ${token}`
   }

   COOKIES:
   - Can store session or authentication information.
   - HttpOnly cookies cannot be read by frontend JavaScript.

   CREDENTIALS:

   fetch(API_URL, {
       credentials: "include"
   });

   - Sends cookies with cross-origin requests when permitted.
   - Backend must configure credentials and a specific allowed origin.
   - Cookie security settings must also be configured.



                  24. ADVANCED IMPORTANT TOPICS

   1. API REFETCHING

      - Fetch data again after creating/updating/deleting.
      - Keeps UI synchronized with backend.

   2. OPTIMISTIC UI

      - Update UI immediately before server confirms.
      - If request fails, revert the change.

   3. PAGINATION

      - Fetch data in smaller portions.
      - Example: 10 users per page.

   4. SEARCH

      - Send search keyword to backend.
      - Example: /api/users?search=altaf

   5. FILTERING

      - Fetch only matching records.
      - Example: /api/users?active=true

   6. SORTING

      - Arrange records by name, date, price, etc.

   7. DEBOUNCING

      - Wait until user stops typing before making
        a search request.
      - Prevents unnecessary API requests.

   8. CANCELLING REQUESTS

      - Prevents unnecessary or outdated requests.
      - Useful when component unmounts or search changes.

      EXAMPLE:

      useEffect(() => {

          const controller = new AbortController();

          async function getUsers() {

              try {

                  const response = await fetch(API_URL, {
                      signal: controller.signal
                  });

                  if (!response.ok) {
                      throw new Error("Request failed");
                  }

                  const data = await response.json();

                  setUsers(data);

              } catch (error) {

                  if (error.name !== "AbortError") {
                      console.log(error);
                  }

              }

          }

          getUsers();

          return () => controller.abort();

      }, []);

      AbortController:
      - Cancels an ongoing fetch request.

      Cleanup function:
      - Runs when component unmounts or before
        the effect runs again.

   9. CACHING

      - Stores previously fetched data.
      - Avoids unnecessary API requests.
      - Libraries like TanStack Query help with this.

   10. TANSTACK QUERY (REACT QUERY)

       - Manages server data.
       - Handles loading and error states.
       - Provides caching and refetching.
       - Supports mutations.
       - Helps synchronize server data with UI.

   11. GLOBAL STATE

       - Context API or Redux can share data between components.
       - Useful for authentication, cart, user information, etc.

   12. API SERVICE FILES

       - Keep API logic outside components.
       - Makes code reusable and easier to maintain.

       Example folder:

       src/
         services/
           userService.js
           productService.js

       Components call service functions instead of
       repeating fetch logic everywhere.


                  25. COMMON REACT API MISTAKES

   MISTAKE 1:
   Forgetting response.json().

   MISTAKE 2:
   Forgetting JSON.stringify() when sending JSON data.

   MISTAKE 3:
   Forgetting Content-Type header when sending JSON.

   MISTAKE 4:
   Forgetting response.ok check.

   MISTAKE 5:
   Using map() on undefined instead of an array.

   MISTAKE 6:
   Forgetting key when rendering lists.

   MISTAKE 7:
   Directly mutating state.

   MISTAKE 8:
   Forgetting e.preventDefault() in form submission.

   MISTAKE 9:
   Using POST instead of PATCH/PUT for updates.

   MISTAKE 10:
   Incorrect API URL or port.

   MISTAKE 11:
   Forgetting backend CORS configuration.

   MISTAKE 12:
   Calling API repeatedly because of incorrect useEffect
   dependencies or state updates.

   MISTAKE 13:
   Not handling loading and error states.

   MISTAKE 14:
   Forgetting that DELETE APIs may return 204 No Content.

   IMPORTANT:
   If the server returns 204, do not call response.json().
   There is no response body to parse.


                  26. COMPLETE REQUEST FLOW

   Let's understand what happens when displaying users.

   STEP 1:
   User opens /users page.

   STEP 2:
   React Router displays Users.jsx.

   STEP 3:
   useEffect runs after the component mounts.

   STEP 4:
   fetch() sends GET request to backend.

   STEP 5:
   Express receives the request.

   STEP 6:
   Express route calls controller.

   STEP 7:
   Controller communicates with MongoDB.

   STEP 8:
   MongoDB returns user records.

   STEP 9:
   Backend sends JSON response to React.

   STEP 10:
   React reads response using response.json().

   STEP 11:
   setUsers(data) updates React state.

   STEP 12:
   React re-renders the component.

   STEP 13:
   map() displays all users on the screen.


                  27. MERN PROJECT STRUCTURE

   FRONTEND:

   website/
     src/
       components/
         Header.jsx
         Footer.jsx

       pages/
         Home.jsx
         Users.jsx
         AddUser.jsx
         EditUser.jsx

       services/
         userService.js

       App.jsx
       main.jsx

     .env


   BACKEND:

   server/
     controllers/
       userController.js

     models/
       userModel.js

     routes/
       userRoutes.js

     server.js


   EXAMPLE BACKEND ROUTES:

   GET    /api/users
   GET    /api/users/:id
   POST   /api/users
   PATCH  /api/users/:id
   DELETE /api/users/:id


                  28. INTERVIEW QUICK REVISION

   Q. What is an API?

   API allows frontend and backend applications
   to communicate.

   Q. What is Fetch?

   Fetch is a built-in JavaScript function used
   to make HTTP requests.

   Q. What is JSON?

   JSON is a lightweight data format used to
   exchange information between applications.

   Q. Why use useEffect with Fetch?

   To fetch initial data when a component mounts
   or when specified dependencies change.

   Q. Why use useState?

   To store API data and update the UI when
   the data changes.

   Q. What is CRUD?

   Create, Read, Update and Delete.

   Q. Difference between PUT and PATCH?

   PUT generally replaces the complete resource.
   PATCH updates selected fields.

   Q. Difference between Fetch and Axios?

   Fetch is built into JavaScript.
   Axios is an external HTTP library.

   Q. What is response.json()?

   It reads and parses the response body as JSON.

   Q. What is JSON.stringify()?

   It converts a JavaScript value into a JSON string.

   Q. Why use response.ok?

   To check whether the HTTP response status
   indicates success (200-299).

   Q. What is CORS?

   A browser security mechanism that controls
   cross-origin resource access.

   Q. What is useParams?

   It reads dynamic parameters from the frontend URL.

   Q. Difference between frontend route and API route?

   Frontend route displays a React page.
   API route handles backend data requests.

   Q. What is AbortController?

   It allows us to cancel ongoing Fetch requests.

   Q. What is optimistic UI?

   Updating the UI before waiting for the server response.

   Q. What is pagination?

   Dividing large amounts of data into smaller pages.

   Q. What is TanStack Query?

   A library for managing server-state data,
   caching, loading, errors and refetching.


                  FINAL GOLDEN RULE

   REACT:
   Displays and manages UI.

   REACT ROUTER:
   Manages frontend pages and navigation.

   FETCH / AXIOS:
   Sends HTTP requests.

   API:
   Connects frontend with backend.

   EXPRESS:
   Handles backend routes and requests.

   CONTROLLER:
   Contains backend business logic.

   MONGOOSE:
   Communicates with MongoDB.

   MONGODB:
   Stores application data.

   JSON:
   Transfers data between applications.

   useState:
   Stores data in React.

   useEffect:
   Runs side effects such as fetching data.

   map():
   Displays multiple records.

   CRUD:
   Creates, reads, updates and deletes records.

   REMEMBER THE COMPLETE FLOW:

   REACT PAGE
       |
       v
   FETCH / AXIOS
       |
       v
   API REQUEST
       |
       v
   EXPRESS ROUTE
       |
       v
   CONTROLLER
       |
       v
   MONGOOSE
       |
       v
   MONGODB
       |
       v
   JSON RESPONSE
       |
       v
   REACT STATE
       |
       v
   UI UPDATE

*/
