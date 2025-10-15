import { type JSX } from "react";
import "./App.css";
import { Button } from "./Button";

function App(): JSX.Element {
    return (
        <>
            <h1>Remote Standalone App</h1>
            <Button title="Button"/>
        </>
    );
}

export default App;
