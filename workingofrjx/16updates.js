/*
       REACT 19.2: ACTIVITY, DISPLAY & VIEWTRANSITION

These three concepts help manage UI visibility and user experience, but they work differently.

1. <Activity>   = Preserves component state.
2. display     = Controls visual visibility.
3. <ViewTransition> = Animates UI changes.

1. <Activity>

WHAT?
- React 19.2 component.
- Hides and shows UI without destroying its state.

SYNTAX:

import { Activity } from "react";

<Activity mode="visible">
    <Dashboard />
</Activity>

<Activity mode="hidden">
    <Dashboard />
</Activity>

MODES:

visible:
- Component is visible.
- Effects run normally.

hidden:
- Component is hidden.
- State is preserved.
- Effects are cleaned up.
- React may render hidden content in the background.

EXAMPLE:
*/

import { Activity, useState } from "react";

function App() {

    const [show, setShow] = useState(true);

    return (
        <>
            <button onClick={() => setShow(!show)}>
                Toggle
            </button>

            <Activity mode={show ? "visible" : "hidden"}>
                <Counter />
            </Activity>
        </>
    );
}

function Counter() {

    const [count, setCount] = useState(0);

    return (
        <button onClick={() => setCount(count + 1)}>
            Count: {count}
        </button>
    );
}

/*
If count = 5 and we hide Counter, then show it again:

Count remains 5.

WHY?
Activity preserves component state.

2. DISPLAY (CSS)

WHAT?
- CSS property used to control how elements appear.

COMMON VALUES:

display: block;
display: inline;
display: flex;
display: grid;
display: none;

MOST IMPORTANT:

display: none;
- Hides the element.
- Removes it from visual layout.
- Does not destroy React component state.

EXAMPLE:
*/

function App() {

    const [show, setShow] = useState(true);

    return (
        <div style={{ display: show ? "block" : "none" }}>
            <Counter />
        </div>
    );
}

/*
IMPORTANT:

- CSS display:none hides the element visually.
- React component remains mounted.
- Its state remains preserved.
- Its effects generally continue running.

DIFFERENCE:

<Activity mode="hidden">
    <Counter />
</Activity>

- Hides UI.
- Preserves state.
- Cleans up effects.

display:none:
- Hides UI.
- Preserves state.
- Does not automatically clean up effects.

3. <ViewTransition>

WHAT?
- React 19.2 component.
- Integrates React UI updates with the browser's View Transition API.
- Makes UI changes visually animated.

IMPORT:
*/

import { ViewTransition, startTransition } from "react";

/*
BASIC SYNTAX:

<ViewTransition>
    <Dashboard />
</ViewTransition>

IMPORTANT PROPS:

enter:
- Controls entering animation.

exit:
- Controls exiting animation.

update:
- Controls update animation.

share:
- Controls shared-element animation.

name:
- Identifies a named view transition.

EXAMPLE:
*/

function App() {

    const [page, setPage] = useState("home");

    function changePage() {

        startTransition(() => {
            setPage("about");
        });

    }

    return (
        <>
            <button onClick={changePage}>
                Change Page
            </button>

            <ViewTransition>
                <div>
                    {page === "home" ? "Home" : "About"}
                </div>
            </ViewTransition>
        </>
    );
}

/*
IMPORTANT:
- ViewTransition handles visual animations.
- It does not preserve component state.
- It works with React Transitions.
- Actual animations depend on browser support and appropriate transition CSS.
  
4. HOW ARE THEY RELATED?

Imagine a website with Home and About tabs.

ACTIVITY:
- Keeps both components' states preserved.
- Hides the inactive component.

DISPLAY:
- Simply hides elements visually using CSS.
- Does not provide Activity's lifecycle behavior.

VIEWTRANSITION:
- Animates changes between UI states.

5. COMBINED EXAMPLE
*/

function App() {

    const [page, setPage] = useState("home");

    return (
        <>
            <button onClick={() => setPage("home")}>
                Home
            </button>

            <button onClick={() => setPage("about")}>
                About
            </button>

            <ViewTransition>
                <Activity mode={page === "home" ? "visible" : "hidden"}>
                    <Home />
                </Activity>

                <Activity mode={page === "about" ? "visible" : "hidden"}>
                    <About />
                </Activity>
            </ViewTransition>
        </>
    );
}

/*
Here:

Activity:
- Preserves Home and About states.

ViewTransition:
- Provides transition animations when supported and appropriately triggered.

display:
- Not needed here because Activity already handles visibility.

FEATURE          PURPOSE

Activity         Hide/show + preserve state.
CSS display      Control visual visibility.
ViewTransition   Animate UI changes.

STATE PRESERVED?

Activity         YES
CSS display:none YES (component stays mounted)
ViewTransition   Not its responsibility.

EFFECTS CLEANED UP?

Activity hidden  YES
CSS display:none NO
ViewTransition   Not its responsibility.

ANIMATION?

Activity         Not its primary purpose.
CSS display      Not automatically.
ViewTransition   YES.

Activity:
- Tabs.
- Dashboards.
- Multi-step forms.
- Preserving screen state.

CSS display:
- Simple show/hide.
- Responsive layouts.
- Basic visibility control.

ViewTransition:
- Page transitions.
- Image transitions.
- Tab animations.
- Smooth UI updates.

Activity         = PRESERVE
display          = HIDE / SHOW
ViewTransition   = ANIMATE

They solve different problems and can work together.

*/
