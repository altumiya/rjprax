import React, { useState } from "react";

// 1. CONTROLLED COMPONENTS

// Controlled component = React controls the input value.
// We use useState to store whatever the user types.
// value={name} connects the input with React state. onChange updates the state whenever the user types.

// FLOW:
// User types -> onChange runs -> state updates -> React displays the updated value.

// 2. MAIN COMPONENT

function App() {

  // 3. STATES

  // Store normal input values.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Store checkbox value.
  // Checkbox gives true or false.
  const [agree, setAgree] = useState(false);

  // Store selected radio option.
  const [gender, setGender] = useState("");

  // Store selected dropdown value.
  const [city, setCity] = useState("");

  // Store errors.
  const [errors, setErrors] = useState({});

  // Store submitted data.
  const [submittedData, setSubmittedData] = useState(null);

  // 4. INPUT HANDLING

  // e = event object.
  // e.target = the input where the event happened.
  // e.target.value = value entered by the user.

  const handleName = (e) => {
    setName(e.target.value);
  };

  // Same thing can be written directly in JSX:
  // onChange={(e) => setEmail(e.target.value)}

  // 5. FORM VALIDATION
  const validateForm = () => {

    let newErrors = {};

    // Check whether name is empty.
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    // Check email.
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } 
    // Basic email format check.
    else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Enter a valid email";
    }

    // Check checkbox.
    if (!agree) {
      newErrors.agree = "Please accept the terms";
    }

    // Check radio button.
    if (!gender) {
      newErrors.gender = "Please select gender";
    }

    // Check dropdown.
    if (!city) {
      newErrors.city = "Please select a city";
    }

    // Save all errors.
    setErrors(newErrors);

    // If no errors, return true.
    return Object.keys(newErrors).length === 0;
  };

  // 6. FORM SUBMISSION
  const handleSubmit = (e) => {

    // Prevent page refresh.
    e.preventDefault();

    // Check validation before submitting.
    if (!validateForm()) {
      return;
    }

    // Collect all input values.
    const formData = {
      name,
      email,
      agree,
      gender,
      city
    };

    // Display submitted data.
    setSubmittedData(formData);

    console.log(formData);
  };

  // 7. RESET FORM

  const handleReset = () => {

    setName("");
    setEmail("");
    setAgree(false);
    setGender("");
    setCity("");

    setErrors({});
    setSubmittedData(null);
  };

  // 8. JSX

  return (

    <div>

      <h1>Registration Form</h1>

      <form onSubmit={handleSubmit}>

        {/* TEXT INPUT*/}

        {/* htmlFor connects label with input id.
            When we click the label, input gets focus.
            
            React uses htmlFor instead of HTML's for.
        */}

        <label htmlFor="name">Name:</label>

        <input
          type="text"
          id="name"
          value={name}
          onChange={handleName}
          placeholder="Enter your name"
        />

        {/* Display error only when error exists. */}

        {errors.name && <p>{errors.name}</p>}


        {/*EMAIL INPUT*/}

        <label htmlFor="email">Email:</label>

        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter email"
        />

        {errors.email && <p>{errors.email}</p>}


        {/* CHECKBOX */}

        {/* Checkbox is used for true/false choices.
            
            checked = controls whether checkbox is selected.
            onChange = updates its state.
            e.target.checked = true or false.
            
            IMPORTANT:
            Checkbox uses checked, not value.
        */}

        <label htmlFor="agree">
          <input
            type="checkbox"
            id="agree"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />

          I accept the terms and conditions.
        </label>

        {errors.agree && <p>{errors.agree}</p>}


        {/*RADIO BUTTONS */}

        {/* Radio buttons = select only ONE option.
            
            All related radio buttons must have
            the same name.
            
            checked checks which option is selected.
            e.target.value stores selected option.
        */}

        <p>Select Gender:</p>

        <label>
          <input
            type="radio"
            name="gender"
            value="Male"
            checked={gender === "Male"}
            onChange={(e) => setGender(e.target.value)}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="Female"
            checked={gender === "Female"}
            onChange={(e) => setGender(e.target.value)}
          />
          Female
        </label>

        {errors.gender && <p>{errors.gender}</p>}


        {/*DROPDOWN / SELECT*/}

        {/* Dropdown uses select.
            
            value = currently selected option.
            onChange = updates selected option.
            
            option value="" acts as the default choice.
        */}

        <label htmlFor="city">Select City:</label>

        <select
          id="city"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        >

          <option value="">Choose City</option>

          <option value="Mumbai">Mumbai</option>

          <option value="Delhi">Delhi</option>

          <option value="Pune">Pune</option>

        </select>

        {errors.city && <p>{errors.city}</p>}


        {/*SUBMIT AND RESET*/}

        <button type="submit">
          Submit
        </button>

        {/* type="button" prevents accidental form submission. */}

        <button type="button" onClick={handleReset}>
          Reset
        </button>

      </form>


      {/*9. DISPLAY INPUT VALUES */}

      {/* We can display values directly using {}.
          
          React updates the screen whenever state changes.
      */}

      <h2>Live Input Preview</h2>

      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Accepted Terms: {agree ? "Yes" : "No"}</p>
      <p>Gender: {gender}</p>
      <p>City: {city}</p>


      {/* Display submitted data only after submission. */}

      {submittedData && (

        <div>
          <h2>Submitted Details</h2>

          <p>Name: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Gender: {submittedData.gender}</p>
          <p>City: {submittedData.city}</p>

        </div>

      )}

    </div>
  );
}
// 10. ARRAYS IN JSX
// We can store multiple values inside an array.

const fruits = ["Apple", "Banana", "Mango", "Orange"];

// map() loops through an array.It returns JSX for every array item.

// Syntax:
// array.map((item) => (
//   <p>{item}</p>
// ));

// 11. REUSABLE COMPONENT + ARRAY LOOPING

// Instead of writing the same JSX repeatedly, create one component and reuse it.
// Props send data from parent to child.

function FruitList({ items }) {

  return (

    <div>

      <h2>Fruit List</h2>

      {items.map((fruit, index) => (

        // key helps React identify each list item.
        // Use a unique ID as key when available.

        <p key={index}>
          {fruit}
        </p>

      ))}

    </div>

  );
}

// 12. NESTED ARRAY LOOPING
// Array inside another array/object.
// Use map() inside another map().

// Example data:

const categories = [
  {
    id: 1,
    name: "Fruits",
    items: ["Apple", "Mango", "Banana"]
  },

  {
    id: 2,
    name: "Vegetables",
    items: ["Potato", "Tomato", "Onion"]
  }
];

function CategoryList() {

  return (

    <div>

      <h2>Categories</h2>

      {categories.map((category) => (

        <div key={category.id}>

          <h3>{category.name}</h3>

          {category.items.map((item, index) => (

            <p key={index}>
              {item}
            </p>

          ))}

        </div>

      ))}

    </div>

  );
}

// 13. REUSABLE BUTTON COMPONENT

// One button component. Change its text and behaviour using props.

function CustomButton({ text, onClick }) {

  return (

    <button onClick={onClick}>
      {text}
    </button>

  );

}

// 14. CONNECTING COMPONENTS

// Parent component can use multiple child components. Parent sends data through props.

// Example:
function Example() {

  return (

    <div>

      <h1>Reusable Components</h1>

      {/* Sending array through props. */}

      <FruitList items={fruits} />

      {/* Calling nested looping component. */}

      <CategoryList />

      {/* Sending text and click function through props. */}

      <CustomButton
        text="Click Me"
        onClick={() => alert("Button Clicked")}
      />

    </div>

  );

}

// 15. EXPORT
// App is the main form component.
// Example is a separate component demonstration.
// Use App as the default component.
export default App;
