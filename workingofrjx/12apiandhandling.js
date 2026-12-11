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
