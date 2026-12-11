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

