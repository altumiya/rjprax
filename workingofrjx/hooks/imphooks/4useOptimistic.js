/*
             useOptimistic HOOK

WHAT IS useOptimistic?

- A React hook used to update UI immediately before the server confirms the operation.

- Makes applications feel faster.

EXAMPLE:

Without useOptimistic:
Click Like -> API request -> Server response -> UI updates.

With useOptimistic:
Click Like -> UI updates immediately -> API request
            -> Server confirms -> Actual state updates.

This is called OPTIMISTIC UI.

1. IMPORT & SYNTAX
*/

import { useOptimistic, useState, useTransition } from "react";

/*
const [optimisticState, addOptimistic] =
    useOptimistic(actualState, updateFunction);

actualState:
- Original state, usually from useState or props.

optimisticState:
- Temporary state displayed in the UI.

addOptimistic:
- Function that triggers an optimistic update.

updateFunction:
- Receives current optimistic state and new value.
- Returns the updated optimistic state.

2. BASIC EXAMPLE: LIKE BUTTON
*/

function LikeButton() {

    const [likes, setLikes] = useState(10);

    const [optimisticLikes, addOptimistic] =
        useOptimistic(
            likes,
            (currentLikes, amount) => currentLikes + amount
        );

    async function handleLike() {

        // Immediately show one additional like.
        addOptimistic(1);

        // Simulate API request.
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Update actual state after success.
        setLikes(previous => previous + 1);
    }

    return (
        <>
            <h2>Likes: {optimisticLikes}</h2>
            <button onClick={handleLike}>Like</button>
        </>
    );
}

/*
HOW IT WORKS:

Initially:
Actual state = 10
UI = 10

After clicking:
Actual state = 10
UI = 11 (optimistic update)

After success:
Actual state = 11
UI = 11 (confirmed update)

IMPORTANT:
The optimistic update is temporary.
Actual state must be updated separately.

3. useOptimistic WITH useTransition

Optimistic updates must happen inside an Action or Transition.

For normal event handlers, use useTransition.

*/

function UpdateName() {

    const [name, setName] = useState("Altaf");

    const [optimisticName, setOptimisticName] =
        useOptimistic(name);

    const [isPending, startTransition] = useTransition();

    function updateName() {

        startTransition(async () => {

            // Immediately update UI.
            setOptimisticName("Updated Name");

            // Simulate server request.
            await new Promise(resolve => setTimeout(resolve, 2000));

            // Update actual state.
            setName("Updated Name");

        });
    }

    return (
        <>
            <h2>{optimisticName}</h2>

            <button onClick={updateName}>
                Update Name
            </button>

            {isPending && <p>Updating...</p>}
        </>
    );
}

/*
useTransition:
- Runs updates as non-urgent transitions.
- isPending tells us whether the transition is pending.

4. useOptimistic WITH API / FETCH

EXAMPLE: ADD PRODUCT TO CART
*/

function Cart({ initialCart }) {

    const [cart, setCart] = useState(initialCart);

    const [optimisticCart, addOptimisticProduct] =
        useOptimistic(
            cart,
            (currentCart, product) => [
                ...currentCart,
                { ...product, pending: true }
            ]
        );

    const [isPending, startTransition] = useTransition();

    function addToCart(product) {

        startTransition(async () => {

            // Show product immediately.
            addOptimisticProduct(product);

            try {

                const response = await fetch("/api/cart", {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(product)
                });

                if (!response.ok) {
                    throw new Error("Failed to add product");
                }

                const savedProduct = await response.json();

                // Update actual state using server response.
                setCart(previous => [...previous, savedProduct]);

            } catch (error) {

                console.error(error);

                // No actual state update.
                // Optimistic update disappears when
                // the transition finishes.

            }

        });
    }

    return (
        <>
            <h2>Cart: {optimisticCart.length}</h2>

            {optimisticCart.map((item, index) => (
                <p key={item._id || item.id || index}>
                    {item.name}
                    {item.pending && " (Adding...)"}
                </p>
            ))}

            <button
                disabled={isPending}
                onClick={() => addToCart({
                    id: Date.now(),
                    name: "Shoes"
                })}
            >
                Add Shoes
            </button>
        </>
    );
}

/*
5. useOptimistic WITH FORMS

- Form Actions automatically run inside a Transition.
- Therefore, you don't need useTransition separately.

EXAMPLE:
*/

function CommentForm({ comments, saveComment }) {

    const [optimisticComments, addComment] =
        useOptimistic(
            comments,
            (currentComments, newComment) => [
                ...currentComments,
                {
                    id: Date.now(),
                    text: newComment,
                    pending: true
                }
            ]
        );

    async function handleSubmit(formData) {

        const text = formData.get("comment");

        if (!text.trim()) return;

        // Show comment immediately.
        addComment(text);

        // Save comment on server.
        await saveComment(text);

        // Parent must update actual comments
        // using the confirmed server response.
    }

    return (
        <>
            <form action={handleSubmit}>
                <input name="comment" required />

                <button type="submit">
                    Send
                </button>
            </form>

            {optimisticComments.map(comment => (
                <p key={comment.id}>
                    {comment.text}
                    {comment.pending && " (Sending...)"}
                </p>
            ))}
        </>
    );
}

/*
6. OTHER COMMON USE CASES

ADD:
(current, newItem) => [...current, newItem]

DELETE:
(current, id) =>
    current.filter(item => item.id !== id)

UPDATE:
(current, updatedItem) =>
    current.map(item =>
        item.id === updatedItem.id
            ? updatedItem
            : item
    )

TOGGLE:
(current, newValue) => newValue

LIKE:
(current, amount) => current + amount

7. WHAT HAPPENS WHEN API FAILS?

Example:

1. Actual likes = 10.
2. User clicks Like.
3. UI immediately shows 11.
4. API request fails.
5. Actual likes remain 10.
6. Optimistic update disappears.
7. UI returns to 10.

IMPORTANT:
- useOptimistic doesn't handle API errors.
- Use try/catch.
- Don't update actual state on failure.
- Display an error message if necessary.

8. useOptimistic vs useState vs useTransition

useState:
- Stores actual application state.

useOptimistic:
- Displays temporary state immediately.

useTransition:
- Marks updates as non-urgent.
- Provides isPending.
- Allows optimistic updates in event handlers.

9. IMPORTANT RULES

1. Import from React.
2. Call only inside components or custom hooks.
3. Never call inside conditions or loops.
4. Optimistic updates must run inside Actions
   or Transitions.
5. Always update actual state after success.
6. Use immutable updates for arrays and objects.
7. Handle errors using try/catch.
8. It does NOT save data to MongoDB.
9. It does NOT replace useState.
10. Server remains the source of truth.

10. WHEN TO USE IT?

- Like / Unlike.
- Add / Delete comments.
- Shopping cart.
- Send messages.
- Follow / Unfollow.
- Update profile.
- Update task status.
- Change product quantity.

Avoid it when displaying unconfirmed data
could cause serious problems.

11. INTERVIEW QUESTIONS

Q1. What is useOptimistic?

A: A React hook that displays temporary UI updates before an asynchronous operation completes.

Q2. Why use it?

A: To make applications feel faster and improve UX.

Q3. Does it update the database?

A: No. We need an API request to update the database.

Q4. What happens if the API fails?

A: The optimistic update is discarded when the Action or Transition finishes.

Q5. Can we use it with fetch?

A: Yes. Show an immediate update, send the API request, and update actual state after success.

Q6. Is useTransition compulsory?

A: Optimistic updates need an Action or Transition.
   Form Actions provide one automatically.Event handlers can use useTransition.

12. FINAL FLOW TO REMEMBER

USER CLICKS BUTTON
        |
        v
OPTIMISTIC UPDATE
        |
        v
UI UPDATES IMMEDIATELY
        |
        v
API REQUEST
        |
        v
   API RESULT
    /      \
SUCCESS    FAILURE
  |          |
  v          v
UPDATE     DISCARD
ACTUAL     OPTIMISTIC
STATE      UPDATE
  |          |
  v          v
CONFIRMED  ORIGINAL
UI         UI

REMEMBER:

useState       = Actual state
useOptimistic  = Temporary UI state
useTransition  = Manages non-urgent updates
fetch          = Talks to backend
MongoDB        = Stores permanent data

*/
