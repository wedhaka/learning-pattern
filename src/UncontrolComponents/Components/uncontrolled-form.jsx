import { useRef } from "react";

export const UncontrolledForm = () => {

    const nameImputRef = useRef();
    const ageInputRef = useRef() 

    const submitHandler = (event) => {
        event.preventDefault();
        console.log(nameImputRef.current.value);
        console.log(ageInputRef.current.value);
    }

    return (
        <>
            <form onSubmit={submitHandler} >
                <input type="text" name="name" placeholder="Name" />
                <input type="number" name="age" placeholder="Age"/>
                <input type="submit" value="Submit" />
            </form>
        </>
    )
}