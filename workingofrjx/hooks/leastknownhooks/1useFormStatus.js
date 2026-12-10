// useFormStatus HOOK IN REACT

// WHAT IS useFormStatus?
// useFormStatus is a React hook used to check the status of a form submission.
// It tells us whether a form is currently submitting or not.

// WHY USE IT?
// 1. Disable the submit button while submitting.
// 2. Show "Submitting..." instead of "Submit".
// 3. Prevent users from clicking the button repeatedly.
// 4. Improve the form submission experience.

// IMPORT
import { useFormStatus } from "react-dom";

// BASIC SYNTAX
const { pending } = useFormStatus();

// pending = true  -> Form is submitting.
// pending = false -> Form is not submitting.

// EXAMPLE: FORM SUBMISSION

import { useFormStatus } from "react-dom";

function SubmitButton() {

    // Get the current form submission status
    const { pending } = useFormStatus();

    return (
        <button type="submit" disabled={pending}>
            {pending ? "Submitting..." : "Submit"}
        </button>
    );
}

function MyForm() {

    async function handleSubmit(formData) {

        // Get input value
        const name = formData.get("username");

        // Simulate API request (2 seconds)
        await new Promise(resolve => setTimeout(resolve, 2000));

        console.log(name);
    }

    return (
        <form action={handleSubmit}>

            <input
                type="text"
                name="username"
                placeholder="Enter name"
                required
            />

            <SubmitButton />

        </form>
    );
}

export default MyForm;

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