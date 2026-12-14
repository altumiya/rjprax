/*
          REACT 19.2 - useEffectEvent
WHAT IS useEffectEvent?

- A React hook introduced in React 19.2.
- Allows Effect logic to read the latest props and state without making the Effect re-run.

PROBLEM IT SOLVES:

Sometimes useEffect needs the latest state,but we don't want that state to become a dependency that repeatedly restarts the Effect.

useEffectEvent helps solve this problem.

IMPORT:
*/

import { useEffect, useEffectEvent } from "react";

/*
1. BASIC SYNTAX

const eventFunction = useEffectEvent(() => {
    // Read latest props and state here.
});

useEffect(() => {
    // Use eventFunction here.
}, []);

2. SIMPLE EXAMPLE
*/

function ChatRoom({ roomId, theme }) {

    const onConnected = useEffectEvent(() => {

        // Always reads the latest theme.
        showNotification("Connected!", theme);

    });

    useEffect(() => {

        const connection = createConnection(roomId);

        connection.connect();

        connection.on("connected", onConnected);

        return () => connection.disconnect();

    }, [roomId]);

    return <h2>Chat Room: {roomId}</h2>;
}

/*
HOW IT WORKS:

1. useEffect connects to a chat room.
2. roomId changes -> Effect reconnects.
3. theme changes -> Effect does NOT reconnect.
4. onConnected reads the latest theme.

Without useEffectEvent:Changing theme might unnecessarily restart the connection if theme is an Effect dependency.

3. useEffect vs useEffectEvent

useEffect:
- Handles side effects.
- Synchronizes with external systems.
- Runs based on dependencies.

useEffectEvent:
- Reads the latest props and state.
- Used for non-reactive logic called from Effects.
- Does not make the Effect re-run when those values change.

4. IMPORTANT RULES

1. Import useEffectEvent from React.

2. Call it only at the top level of components or custom hooks.

3. It is designed to be called from Effects and other Effect Events.

4. Do not call it during rendering.

5. Do not pass Effect Events to child components as regular event handlers.

6. Do not use it to hide genuine Effect dependencies.

7. Effect Events are not regular event handlers like onClick.

8. They always read the latest committed props and state.

9. They do not cause Effects to re-run when their referenced values change.

5. WHEN TO USE?

- WebSocket connections.
- Chat applications.
- Event listeners.
- Timers and intervals.
- Notifications.
- External subscriptions.

6. INTERVIEW QUESTIONS

Q1. What is useEffectEvent?
A: A React hook that lets Effect-related logic read the latest props and state without making the Effect re-run.

Q2. Does it replace useEffect?
A: No. It works alongside useEffect.

Q3. Does changing its referenced state restart the Effect?
A: No.

Q4. Can we use it for onClick?
A: No. It is designed for Effect-related logic, not ordinary user event handlers.

7. FINAL DIFFERENCE

useEffect:
Runs side effects.

useEffectEvent:
Reads latest values inside Effect-related logic.

*/
