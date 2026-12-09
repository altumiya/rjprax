/*
REACT PROPS
1. WHAT ARE PROPS?
// Props means Properties.
// Props are used to pass data from a parent componentto a child component.

// Think of props as arguments passed to a function.
// Parent sends data.
// Child receives and uses that data.

// WHY USE PROPS?
// 1. To share data between components.
// 2. To reuse components with different data.
// 3. To pass text, numbers, arrays, objects and functions.
// 4. To pass styles.
// 5. To handle child-to-parent communication using functions.

// IMPORTANT:
// Props are READ-ONLY.
// A child should never directly modify props.

2. PASSING PROPS FROM PARENT TO CHILD
// Parent passes props using JSX attributes.
// Child receives props as a parameter.

*/
function App() {

  return (

    <div>

      <User name="Altaf" age={30} city="Mumbai" />

      <User name="Rahul" age={25} city="Delhi" />

    </div>

  );
}
function User(props) {

  return (

    <div>

      <h2>{props.name}</h2>

      <p>{props.age}</p>

      <p>{props.city}</p>

    </div>

  );
}

/*
HOW IT WORKS:

// App is the parent component.
// User is the child component.

// name="Altaf" passes a string.
// age={30} passes a number.
// city="Mumbai" passes a string.

// props.name receives Altaf.
// props.age receives 30.
// props.city receives Mumbai.

// The same User component can display different data.This is called COMPONENT REUSABILITY.

3. DESTRUCTURING PROPS

// Instead of writing props.name, we can directly extract properties.

// WITHOUT DESTRUCTURING:
function User(props) {
  return <h1>{props.name}</h1>;
}

// WITH DESTRUCTURING:
function User({ name, age, city }) {
  return (
    <div>
      <h1>{name}</h1>
      <p>{age}</p>
      <p>{city}</p>
    </div>
  );
}
// Both approaches work.
// Destructuring makes code shorter and cleaner.

4. DIFFERENT TYPES OF PROPS
// STRING:
<User name="Altaf" />

// NUMBER:
<User age={30} />

// BOOLEAN:
<User isLoggedIn={true} />

// ARRAY:
<User hobbies={["Coding", "Reading"]} />

// OBJECT:
<User userInfo={{ name: "Altaf", age: 30 }} />

// FUNCTION:
<User handleClick={myFunction} />

// JSX / COMPONENT:
<Card heading={<h1>Hello</h1>} />

// IMPORTANT:
// Strings can be passed using quotes.
// JavaScript values are passed using curly braces {}.

5. DEFAULT PROPS
// Default props provide a fallback value when a prop is missing or undefined.

// MODERN RECOMMENDED METHOD:
*/
function User({ name = "Guest", age = 18 }) {

  return (
    <div>
      <h2>{name}</h2>
      <p>{age}</p>
    </div>
  );

}
// Parent:
// <User name="Altaf" age={30} />
// Output:
// Altaf
// 30

// If parent doesn't pass any props:
// <User />

// Output:
// Guest
// 18

// IMPORTANT:
// Default values are used when a prop is undefined. They are NOT used when the prop is null.

// 6. PASSING FUNCTIONS THROUGH PROPS

// A parent can pass a function to a child.

// This allows the child to trigger an action that is defined in the parent.

// EXAMPLE: BUTTON CLICK
// --------------------------------------------------------*/
function App() {

  const handleClick = () => {
    alert("Button clicked!");
  };
return (

    <div>

      <Child handleClick={handleClick} />

    </div>

  );
}
function Child({ handleClick }) {

  return (

    <button onClick={handleClick}>
      Click Me
    </button>

  );

}

/*
HOW IT WORKS:
// 1. Parent creates handleClick.
// 2. Parent passes it to Child using props.
// 3. Child receives handleClick.
// 4. User clicks the button.
// 5. Parent's function executes.

// IMPORTANT:

// onClick={handleClick}
// Passes the function.

// onClick={handleClick()}
// Calls the function immediately during rendering.
// Usually use the first approach for click handlers.

7. PASSING DATA FROM CHILD TO PARENT
// Data normally flows from parent to child.
// But a child can communicate with its parent by calling a function received through props.

// EXAMPLE:
--------------------------------------------------------*/
function App() {

  const showMessage = (message) => {
    alert(message);
  };

  return (
    <div>

      <Child sendMessage={showMessage} />

    </div>
  );
}
function Child({ sendMessage }) {

  return (

    <button onClick={() => sendMessage("Hello Parent!")}>
      Send Message
    </button>

  );

}

/*
HOW IT WORKS:

// Parent creates showMessage.
// Parent passes it to Child.
// Child calls sendMessage("Hello Parent!").
// Parent's function receives the message.

// This is called CHILD-TO-PARENT COMMUNICATION or "CALLBACK COMMUNICATION" using a callback function.

8. PASSING STYLES THROUGH PROPS

// We can pass CSS styles as JavaScript objects.

// IMPORTANT:
// React inline CSS uses camelCase property names.

// Example:
// backgroundColor instead of background-color.fontSize instead of font-size.

*/
function App() {

  return (

    <div>

      <Button
        text="Submit"
        bgColor="green"
        textColor="white"
      />

      <Button
        text="Cancel"
        bgColor="red"
        textColor="white"
      />

    </div>

  );
}
function Button({ text, bgColor, textColor }) {

  return (

    <button
      style={{
        backgroundColor: bgColor,
        color: textColor,
        padding: "10px 20px",
        border: "none",
        cursor: "pointer"
      }}
    >

      {text}

    </button>

  );

}

/*
HOW IT WORKS:
// Parent passes different colors and text.
// Child uses those props inside its style object.

// Same Button component.
// Different appearance.
// No need to create separate button components.

9. PASSING JSX USING PROPS (CHILDREN)
// React provides a special prop called children.

// Whatever we write between a component's opening and closing tags becomes its children prop.

*/
function App() {

  return (

    <Card>

      <h2>Hello Altaf!</h2>

      <p>Welcome to React.</p>

    </Card>

  );

}

function Card({ children }) {

  return (

    <div style={{ border: "1px solid black", padding: "20px" }}>

      {children}

    </div>

  );

}

/*
OUTPUT:

// A card containing:
// Hello Altaf!
// Welcome to React.

// children allows us to pass JSX or other content inside a component.

10. PROPS VS STATE
// PROPS:
// 1. Passed from parent to child.
// 2. Read-only for the receiving component.
// 3. Used to share data.
// 4. Parent controls the passed value.

// STATE:
// 1. Managed by a component.
// 2. Updated using a state setter.
// 3. Used for changing data.
// 4. Updating state triggers a re-render.

// EXAMPLE:
// Props = Parent gives a child a username.
// State = Child manages its own counter.

11. IMPORTANT PROPS RULES

// 1. Props are read-only.

// 2. Props flow from parent to child.

// 3. Use curly braces {} for JavaScript values.

// 4. Use destructuring for cleaner code.

// 5. Use default values when props are missing.

// 6. Functions can be passed as props.

// 7. JSX can be passed as props.

// 8. Props make components reusable.

// 9. Never directly modify props.

// 10. Changing parent state can cause new props to be passed to child components.

                    QUICK REVISION
// PROPS          = Properties passed between components.

// PARENT         = Component passing data.

// CHILD          = Component receiving data.

// DESTRUCTURING  = Extracting props directly.

// DEFAULT PROPS  = Fallback values.

// CALLBACK PROPS = Passing functions to children.

// CHILDREN       = JSX/content passed between component tags.

// STYLE PROPS    = Passing dynamic styling.

// REUSABILITY    = Using one component with different props.

// DATA FLOW      = Parent to child.

// CHILD TO PARENT = Calling a parent function through props.
*/
