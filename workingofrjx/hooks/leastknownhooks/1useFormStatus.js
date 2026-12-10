// useActionState + useFormStatus

// WHAT DO THEY DO?

// useActionState:
// Manages the response returned after form submission.
// Example: Success message or error message.

// useFormStatus:
// Checks whether the form is currently submitting.
// Example: Show "Submitting..." and disable button.

// IMPORT
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

// STEP 1: FORM ACTION FUNCTION

async function submitForm(previousState, formData) {

    const username = formData.get("username");
    const email = formData.get("email");

    // Simulate API request
    await new Promise(resolve => setTimeout(resolve, 2000));

    if (!username || !email) {
        return { message: "Please fill all fields!" };
    }

    return { message: "Form submitted successfully!" };
}

// STEP 2: SUBMIT BUTTON COMPONENT

function SubmitButton() {

    // Track the status of the parent form
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending}>

            {pending ? "Submitting..." : "Submit"}

        </button>
    );
}

// IMPORTANT:
// useFormStatus must be inside a child component of the form whose status we want to track.

// STEP 3: MAIN FORM COMPONENT

function MyForm() {

    // Manage form action result
    const [state, formAction, isPending] = useActionState(
        submitForm,
        { message: "" }
    );

    return (

        <form action={formAction}>

            <input
                type="text"
                name="username"
                placeholder="Enter username"
                required
            />

            <input
                type="email"
                name="email"
                placeholder="Enter email"
                required
            />

            {/* Child component tracks form submission */}
            <SubmitButton />

            {/* Display action response */}
            <p>{state.message}</p>

        </form>
    );
}

export default MyForm;

// HOW BOTH HOOKS WORK TOGETHER

// 1. User fills the form.

// 2. User clicks Submit.

// 3. useActionState calls submitForm.

// 4. isPending becomes true while the action runs.

// 5. useFormStatus also detects submission.Its pending becomes true.

// 6. Submit button displays "Submitting..."and becomes disabled.

// 7. Action function finishes and returns a message.

// 8. useActionState updates state.

// 9. Message appears on the screen.

// 10. Both pending values become false.

// DIFFERENCE

// useActionState:
// Manages the result of form submission.
// Returns: state, formAction, isPending.

// useFormStatus:
// Tracks the parent form's submission status.
// Returns: pending, data, method, action.

// REMEMBER:

// useActionState = What response did the form return?

// useFormStatus = Is the form submitting right now?

// Both can be used together for better form handling.

// IMPORTANT RULES

// 1. Import useFormStatus from "react-dom".

// 2. It must be used inside a CHILD COMPONENT of the form.

// 3. Calling useFormStatus directly inside MyForm will NOT track the status of that same form.

// 4. It returns an object containing:
//    pending -> Is the form submitting?
//    data    -> FormData being submitted.
//    method  -> GET or POST.
//    action  -> Form action function.

// 5. It works with forms using the action prop.

// 6. It does not submit the form itself.It only provides information about submission status.

// useFormStatus vs useState

// useState:
// Manually manage loading/submitting states.

// useFormStatus:
// Automatically tells us whether the parent form is submitting.

// REMEMBER:
// useFormStatus = Track form submission status.
// pending = Show loading UI or disable submit button.
