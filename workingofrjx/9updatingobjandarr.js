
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
