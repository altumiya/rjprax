
import React, { useState } from "react";

/*
1. IMMUTABILITY – MOST IMPORTANT RULE
// React state should be treated as READ-ONLY.
// NEVER change the original object or array directly.
// Always create a NEW object or array when updating state.

// WHY?
// React compares old and new state using Object.is().
// Objects and arrays are compared by reference (identity),not by checking every property inside them.

// Same reference = React may skip the update.
// New reference = React can detect the changed state.

// BAD:
user.age = 26;
setUser(user);

// GOOD:
setUser({ ...user, age: 26 });

// Spread (...) creates a new object.

2. UPDATING OBJECTS IN STATE
*/

function UserProfile() {

  const [user, setUser] = useState({
    name: "Sam",
    age: 25,
    role: "Developer"
  });

  // UPDATE ONE PROPERTY

  function updateName() {

    setUser({
      ...user,       // Copy existing properties
      name: "Alex"   // Change only name
    });

  }

  // UPDATE USING FUNCTIONAL UPDATER

  function birthday() {

    setUser(prev => ({
      ...prev,
      age: prev.age + 1
    }));

  }

  // WHY prev?
  // It gives us the latest previous state. Useful when new state depends on old state.

  // UPDATE MULTIPLE PROPERTIES

  function updateUser() {

    setUser(prev => ({
      ...prev,
      name: "Rahul",
      age: 30
    }));

  }

  // DYNAMIC PROPERTY UPDATE

  function handleChange(e) {

    const { name, value } = e.target;

    setUser(prev => ({
      ...prev,
      [name]: value
    }));

  }

  // [name] means use the value of name as the property key. Useful when multiple inputs update one object.

  // REMOVE A PROPERTY

  function removeRole() {

    setUser(prev => {

      const { role, ...remaining } = prev;

      return remaining;

    });

  }

  return (
    <div>

      <p>{user.name} - {user.age} - {user.role}</p>

      <input
        name="name"
        value={user.name}
        onChange={handleChange}
      />

      <button onClick={birthday}>Birthday</button>

      <button onClick={updateName}>Change Name</button>

      <button onClick={removeRole}>Remove Role</button>

    </div>
  );
}

/*
3. NESTED OBJECT UPDATING

// Example:

const person = {
  name: "Sam",
  address: {
    city: "Mumbai",
    country: "India"
  }
};

// Problem:
// Spread (...) creates only a SHALLOW COPY. It copies only the first level.

// BAD:

const copy = { ...person };

copy.address.city = "Pune";

// WHY BAD?
// Outer object is new.
// But address is still the SAME nested object.
// Changing its city also changes the original object.

// GOOD:
*/

function NestedObject() {

  const [person, setPerson] = useState({
    name: "Sam",
    address: {
      city: "Mumbai",
      country: "India"
    }
  });

  function updateCity() {

    setPerson(prev => ({

      ...prev, // Copy outer object

      address: {

        ...prev.address, // Copy nested object

        city: "Pune" // Update city

      }

    }));

  }

  return (
    <button onClick={updateCity}>
      {person.address.city}
    </button>
  );
}

/*
REMEMBER:

// Copy every level from outside to inside
// until you reach the property you want to update.

//4. UPDATING ARRAYS IN STATE

// Array methods can either MUTATE the original array or RETURN a new array.

// MUTATING METHODS (Avoid directly on state):

// push()
// pop()
// shift()
// unshift()
// splice()
// sort()
// reverse()

// IMMUTABLE ALTERNATIVES:

// Add       -> [...prev, item]
// Remove    -> filter()
// Update    -> map()
// Insert    -> slice() + spread
// Sort      -> [...prev].sort()
// Reverse   -> [...prev].reverse()

//5. ADDING ITEMS TO AN ARRAY


function AddItems() {

  const [fruits, setFruits] = useState(["Apple", "Banana"]);

  // ADD AT END

  function addFruit() {

    setFruits(prev => [...prev, "Mango"]);

  }

  // ADD AT START

  function addAtStart() {

    setFruits(prev => ["Orange", ...prev]);

  }

  return (
    <button onClick={addFruit}>Add Fruit</button>
  );
}

/*
6. REMOVING ITEMS FROM AN ARRAY

// filter() creates a new array.
// Keep everything EXCEPT the item we want to remove.
*/

function RemoveItems() {

  const [fruits, setFruits] = useState([
    "Apple",
    "Banana",
    "Mango"
  ]);

  function removeFruit() {

    setFruits(prev =>
      prev.filter(fruit => fruit !== "Banana")
    );

  }

  return (
    <button onClick={removeFruit}>Remove Banana</button>
  );
}


/*
7. UPDATING AN ITEM INSIDE AN ARRAY

// VERY IMPORTANT FOR REAL PROJECTS.

// Example:
// Update one product, user or todo inside an array.

// map() checks every item.
// If ID matches, return a NEW object. Otherwise, return the original item.
*/

function UpdateItems() {

  const [users, setUsers] = useState([

    { id: 1, name: "Sam", active: false },
    { id: 2, name: "Rahul", active: false },
    { id: 3, name: "Amit", active: true }

  ]);

  function activateUser(id) {

    setUsers(prev =>

      prev.map(user =>

        user.id === id

          ? { ...user, active: true }

          : user

      )

    );

  }

  return (
    <button onClick={() => activateUser(2)}>
      Activate Rahul
    </button>
  );
}

// REMEMBER:

// map() = Update or transform items.
// filter() = Remove or select items.

/*
8. INSERTING AT A PARTICULAR INDEX

// slice() extracts parts of an array.
// It does NOT mutate the original array.
*/

function InsertItems() {

  const [numbers, setNumbers] = useState([10, 20, 40, 50]);

  function insertNumber() {

    setNumbers(prev => [

      ...prev.slice(0, 2), // Before index 2

      30,                  // New item

      ...prev.slice(2)     // From index 2 onward

    ]);

  }

  return (
    <button onClick={insertNumber}>Insert 30</button>
  );
}

/*
9. SORTING AND REVERSING ARRAYS

// sort() and reverse() mutate the original array.

// BAD:
numbers.sort();

// GOOD:
*/

function SortItems() {

  const [numbers, setNumbers] = useState([30, 10, 20]);

  function sortNumbers() {

    setNumbers(prev =>
      [...prev].sort((a, b) => a - b)
    );

  }

  // Modern JavaScript:
  // toSorted() creates a new sorted array.
  // toReversed() creates a new reversed array.

  // setNumbers(prev => prev.toSorted((a, b) => a - b));

  return (
    <button onClick={sortNumbers}>Sort</button>
  );
}

/*
10. OBJECTS INSIDE ARRAYS – IMPORTANT TRAP

// Copying an array does NOT copy its nested objects.

// BAD:

const newTodos = [...todos];

newTodos[0].done = true;

// WHY BAD?
// Array is new.
// But objects inside are still shared.

// GOOD:

setTodos(prev =>
  prev.map(todo =>
    todo.id === 1
      ? { ...todo, done: true }
      : todo
  )
);

// Copy the array AND the object being updated.

11. FUNCTIONAL UPDATER – WHY USE prev?

// BAD:

setCount(count + 1);
setCount(count + 1);

// Both updates may use the same old count.
// Result: increases only by 1.

// GOOD:

setCount(prev => prev + 1);
setCount(prev => prev + 1);

// Each updater receives the latest queued state.
// Result: increases by 2.

// RULE:

// If new state depends on previous state, prefer functional updater syntax.

// setState(prev => newValue)

12. RESETTING OBJECTS AND ARRAYS

// Reset object:

setUser({
  name: "",
  age: 0
});

// Reset array:

setTodos([]);

// Clear selected item:

setSelectedItem(null);

13. CONDITIONAL UPDATES

// Update only when a condition matches.

setUsers(prev =>
  prev.map(user =>
    user.id === 2
      ? { ...user, active: !user.active }
      : user
  )
);

// This toggles active status:
// true becomes false.
// false becomes true.

14. DEEPLY NESTED STATE – IMMER

// If objects are deeply nested,
// writing multiple spreads becomes difficult.

// Immer is a library that simplifies immutable updates.

// Install:
// npm install use-immer

// Example:

import { useImmer } from "use-immer";

// const [person, updatePerson] = useImmer({
//   name: "Sam",
//   address: {
//     city: "Mumbai"
//   }
// });

// updatePerson(draft => {
//   draft.address.city = "Pune";
// });

// Looks like mutation, but Immer creates a new immutable state internally.

// You don't need Immer for normal object/array updates.

/*
15. IMPORTANT DIFFERENCES

// map()
// Used to update or transform array items.
// Returns a new array.

// filter()
// Used to remove items or select matching items.
// Returns a new array.

// find()
// Returns the FIRST matching item.
// Does not return an array.

// slice()
// Extracts a portion of an array.
// Does not mutate the original.

// spread (...)
// Copies enumerable properties/items into a new object/array.

// Functional updater
// Uses the previous state to calculate the next state.

// Shallow copy
// Copies only the first level.
// Nested objects remain shared unless copied separately.

16. COMPLETE CHEAT SHEET

// OBJECTS:

// Update property:
setUser(prev => ({ ...prev, name: "Alex" }));

// Update dynamic property:
setUser(prev => ({ ...prev, [name]: value }));

// Remove property:
setUser(prev => {
  const { age, ...rest } = prev;
  return rest;
});

// Update nested property:
setUser(prev => ({
  ...prev,
  address: {
    ...prev.address,
    city: "Pune"
  }
}));

// ARRAYS:

// Add:
setItems(prev => [...prev, newItem]);

// Add at beginning:
setItems(prev => [newItem, ...prev]);

// Remove:
setItems(prev => prev.filter(item => item.id !== id));

// Update:
setItems(prev =>
  prev.map(item =>
    item.id === id ? { ...item, name: "New Name" } : item
  )
);

// Find:
const selected = items.find(item => item.id === id);

// Sort:
setItems(prev => [...prev].sort());

// Reverse:
setItems(prev => [...prev].reverse());

// Reset:
setItems([]);

/*
INTERVIEW QUESTIONS

// Q1. Why should we not mutate React state?
// Because React uses state identity to determine whether an update is necessary. Direct mutation keeps the same
// reference and can cause React to skip the update.

// Q2. What is immutability?
// Not changing existing data directly. Instead, creating a new copy with the required changes.

// Q3. What is the spread operator used for?
// To copy existing object properties or array elements.

// Q4. What is a shallow copy?
// A copy of only the first level. Nested objects are still shared.

// Q5. Difference between map and filter?
// map = Transform/update items.
// filter = Select/remove items.

// Q6. Why use functional state updates?
// To calculate new state using the latest previous state.

// Q7. Can we use push() in React state?
// Not directly on the existing state array. Use spread or another immutable approach.

// Q8. How do you update an object inside an array?
// Use map() and spread syntax.

// Q9. How do you update nested objects?
// Copy every level along the path to the property.

// Q10. What is Immer?
// A library that simplifies immutable state updates.

FINAL GOLDEN RULE
// OBJECT:
// Copy using {...oldObject}

// ARRAY:
// Copy using [...oldArray]

// NESTED OBJECT:
// Copy every nested level.

// ARRAY OF OBJECTS:
// Copy the array AND the object being updated.

// PREVIOUS STATE:
// Use prev => whenever the update depends on old state.

// NEVER MUTATE REACT STATE DIRECTLY.
*/

// KEYS IN REACT (LIST RENDERING)
// WHAT?
// key is a special prop used when rendering lists with map().
// It helps React uniquely identify each element between renders.

// EXAMPLE:

const fruits = [
  { id: 1, name: "Apple" },
  { id: 2, name: "Banana" },
  { id: 3, name: "Mango" }
];

function FruitList() {
  return (
    <>
      {fruits.map(fruit => (
        <h2 key={fruit.id}>{fruit.name}</h2>
      ))}
    </>
  );
}

// WHY KEY?
// Helps React identify which elements are:
// 1. New (added).
// 2. Removed.
// 3. Updated.
// 4. Moved.

// HOW?
// React compares keys between renders.
// Stable keys help React track the same elements and update the DOM efficiently.

// WITHOUT KEY:
// React shows a warning: Each child in a list should have a unique "key" prop.

// KEY RULES:
// 1. Keys must be unique among siblings.
// 2. Keys should remain stable between renders.
// 3. Prefer unique database IDs.
// 4. Avoid array index if list items can be added, removed or reordered.
// 5. Do not generate random keys during rendering.
// 6. key is NOT available as a normal component prop.

// IMPORTANT:
// key is a JSX attribute, NOT an argument of map().

// map() callback arguments:
// map((item, index, array) => {})

// KEY VS INDEX:
// <h2 key={fruit.id}>{fruit.name}</h2>

// key={fruit.id} = Identifies the rendered element.
// index = Position of an item in the array.

// REMEMBER:
// key helps React's reconciliation process identify elements between renders and update the UI correctly.
