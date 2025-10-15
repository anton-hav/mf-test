import type { JSX } from "react";
import { useCount } from "./stores/buttonStore";

interface ButtonProps {
    title: string;
}

export const Button = (props: ButtonProps): JSX.Element => {
    const [state, setState] = useCount();
    return (
        <button onClick={() => setState(state + 1)}>
            {props.title}. Clicked {state} times.
        </button>
    );
};

export default Button;