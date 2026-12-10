// useTransition HOOK IN REACT

// WHAT IS useTransition?

// useTransition lets React handle some UI updates in the background without blocking urgent updates.

// WHY USE IT?

// 1. Keep the UI responsive.
// 2. Handle slow UI updates.
// 3. Show loading indicators during transitions.
// 4. Prioritise important user interactions.
// 5. Prevent heavy UI updates from affecting typing/clicking.

// IMPORT
import { useTransition, useState } from "react";

// BASIC SYNTAX

const [isPending, startTransition] = useTransition();

// isPending = true while transition is pending.
// startTransition = Marks an update as non-urgent.

// EXAMPLE 1: BASIC COUNTER

function Counter() {

    const [count, setCount] = useState(0);

    const [isPending, startTransition] = useTransition();

    function handleClick() {

        startTransition(() => {

            // Mark this update as non-urgent
            setCount(count + 1);

        });

    }

    return (

        <div>

            <h2>{count}</h2>

            <button onClick={handleClick}>
                Increase
            </button>

            {isPending && <p>Updating...</p>}

        </div>

    );

}

// EXAMPLE 2: SEARCH WITH useTransition

function Search() {

    const [input, setInput] = useState("");
    const [search, setSearch] = useState("");

    const [isPending, startTransition] = useTransition();

    function handleChange(e) {

        // Urgent update: Update input immediately
        setInput(e.target.value);

        // Non-urgent update: Update search results
        startTransition(() => {

            setSearch(e.target.value);

        });

    }

    return (

        <div>

            <input
                value={input}
                onChange={handleChange}
                placeholder="Search..."
            />

            {isPending && <p>Loading results...</p>}

            <p>Searching for: {search}</p>

        </div>

    );

}

// IMPORTANT RULES

// 1. useTransition does not delay code using setTimeout.

// 2. It tells React that an update is non-urgent.

// 3. Urgent updates like typing should happen immediately.

// 4. Heavy UI updates can be marked as transitions.

// 5. You cannot use startTransition to control text input state.

// 6. isPending tells us whether the transition is pending.

// 7. It does not automatically make API requests faster.

// useTransition vs useState vs useDeferredValue

// useState:
// Stores and updates component state.

// useTransition:
// Marks state updates as non-urgent.

// useDeferredValue:
// Lets a value update later when React has time.

// useTransition vs useFormStatus

// useTransition:
// Tracks non-urgent UI updates.

// useFormStatus:
// Tracks parent form submission status.

// REAL-WORLD USES

// 1. Large search result lists.
// 2. Filtering thousands of products.
// 3. Switching between heavy tabs.
// 4. Rendering large tables.
// 5. Updating complex UI.

// REMEMBER:

// useTransition = Keep UI responsive during non-urgent updates.

// isPending = Is the transition still pending?
