import React, { useId } from "react";

/*
1. useId() HOOK

// useId() is a React hook.
// It generates unique IDs for HTML elements.

// MAIN PURPOSE:
// Accessibility.

// WHY?
// To connect labels, inputs, descriptions and error messages.

// BASIC SYNTAX:
*/

function EmailForm() {

  const emailId = useId();

  return (
    <div>

      <label htmlFor={emailId}>Email</label>

      <input id={emailId} type="email" />

    </div>
  );
}

/*
// htmlFor connects label with input. Both must have the SAME ID.
// Clicking the label focuses its input.

2. MULTIPLE INPUT FIELDS USING useId()
*/

function RegistrationForm() {

  const id = useId();

  return (
    <div>

      <label htmlFor={`${id}-name`}>Name</label>
      <input id={`${id}-name`} />

      <label htmlFor={`${id}-email`}>Email</label>
      <input id={`${id}-email`} />

      <label htmlFor={`${id}-password`}>Password</label>
      <input id={`${id}-password`} />

    </div>
  );
}
/*
// One generated ID can be used as a base. Add different suffixes to create related IDs.

3. useId() IN REUSABLE COMPONENTS
*/

function CustomInput({ label, type = "text" }) {

  const id = useId();

  return (
    <div>

      <label htmlFor={id}>{label}</label>

      <input id={id} type={type} />

    </div>
  );
}

// Usage:

function App() {

  return (
    <div>

      <CustomInput label="Username" />

      <CustomInput label="Email" type="email" />

      <CustomInput label="Password" type="password" />

    </div>
  );
}

/*
// Each component instance gets its own ID.
// No need to manually create IDs.

4. useId() WITH ACCESSIBILITY

// aria-describedby connects an input with its description or error message.
*/

function PasswordInput() {

  const id = useId();

  return (
    <div>

      <label htmlFor={`${id}-password`}>
        Password
      </label>

      <input
        id={`${id}-password`}
        type="password"
        aria-describedby={`${id}-error`}
      />

      <p id={`${id}-error`}>
        Password must contain 8 characters.
      </p>

    </div>
  );
}
/*
// Screen readers can understand which message belongs to which input.

5. WHAT IS KEY IN REACT?
// key is a special prop used when rendering lists.

// WHY?

// React needs to identify individual list items.

// It helps React understand:
// 1. Which item was added.
// 2. Which item was removed.
// 3. Which item was updated.
// 4. Which item was reordered.
*/

function UserList() {

  const users = [
    { id: 1, name: "Altaf" },
    { id: 2, name: "Rahul" },
    { id: 3, name: "Amit" }
  ];

  return (
    <ul>

      {users.map(user => (

        <li key={user.id}>
          {user.name}
        </li>

      ))}

    </ul>
  );
}

/*
// key should be unique among siblings.
// Prefer stable IDs from your data.

6. WHY NOT useId() FOR KEY?
// BAD:

function BadList({ users }) {

  const id = useId();

  return (
    <>
      {users.map(user => (
        <p key={`${id}-${user.name}`}>
          {user.name}
        </p>
      ))}
    </>
  );
}

// Although this example follows the Rules of Hooks,
// using useId() to generate list keys is still incorrect.

// WHY?

// 1. useId() is designed for accessibility IDs.
// 2. List keys should come from the actual data.
// 3. Generated IDs should not replace stable data IDs.

// GOOD:

{users.map(user => (
  <p key={user.id}>{user.name}</p>
))}

// IMPORTANT: Never call useId() inside map(), loops or conditions.

7. INDEX AS KEY

// Sometimes data doesn't have an ID.

// We can use the array index ONLY when the list is static and items will not be reordered,
// inserted or deleted.

const fruits = ["Apple", "Banana", "Mango"];

fruits.map((fruit, index) => (
  <p key={index}>{fruit}</p>
));

// But for dynamic lists, prefer stable IDs.

// BAD for dynamic lists:
// key={index}

// GOOD:
// key={user.id}

8. REAL-WORLD MERN EXAMPLE

// MongoDB automatically provides _id for documents in a collection.

function ProductList({ products }) {

  return (
    <div>

      {products.map(product => (

        <div key={product._id}>

          <h3>{product.name}</h3>

          <p>{product.price}</p>

        </div>

      ))}

    </div>
  );
}

// MongoDB _id = Stable document identifier.
// React key = Helps React identify list elements.
// We can use the same database ID as the React key.

9. IMPORTANT RULES

// useId():

// 1. Used for accessibility.
// 2. Connect labels and inputs.
// 3. Connect descriptions and errors.
// 4. Can be used in reusable components.
// 5. Don't use for list keys.
// 6. Don't use for database IDs.
// 7. Don't call inside loops or conditions.

// key:

// 1. Used when rendering lists.
// 2. Should be unique among siblings.
// 3. Should remain stable between renders.
// 4. Prefer IDs from your data.
// 5. Avoid index for dynamic lists.
// 6. key is a special React prop.
// 7. key is NOT available inside the child as props.

// Example:

<CustomInput key="email" label="Email" />

// Inside CustomInput: props.key will NOT give you "email".

// If the child needs the value, pass it separately as another prop.


10. useId() VS key VS DATABASE ID

// useId():
// Generates unique IDs for UI accessibility.

// key:
// Helps React identify list items during reconciliation.

// MongoDB _id:
// Uniquely identifies a database document.

// Example:

const product = {
  _id: "101",
  name: "Laptop"
};

// <div key={product._id}>
//   {product.name}
// </div>

// Here:
// MongoDB provides the ID.
// React uses that ID as its key.

11. INTERVIEW QUESTIONS

// Q1. What is useId()?
// A React hook that generates unique IDs, mainly for accessibility.

// Q2. Why do we use useId()?
// To connect labels, inputs, descriptions and errors.

// Q3. What is key in React?
// A special prop that helps React identify list items.

// Q4. Why shouldn't we use useId() for keys?
// Because list keys should come from stable data, not IDs generated for accessibility.

// Q5. Can we use array index as key?
// Yes, for static lists. Avoid it for lists that change or reorder.

// Q6. Can we use MongoDB _id as key?
// Yes. It is a good stable identifier.

// Q7. Can we access key through props?
// No. React reserves key. Pass another prop if the child needs that value.

// Q8. Can useId() be called inside map()?
// No. Hooks must follow the Rules of Hooks.

// Q9. What is aria-describedby?
// An accessibility attribute connecting an element with its description or error message.

FINAL SUMMARY
// useId() = Generate unique UI IDs.
// key = Identify list items.
// MongoDB _id = Identify database documents.

// LABEL + INPUT:
// useId()

// ARRAY + MAP:
// key={item.id}

// DATABASE:
// _id

// GOLDEN RULE:
// Never confuse accessibility IDs with list keys.
*/
