import { type JSX } from "react";
import "./App.css";

import Button from "mf_button/Button";
import { useCount } from "mf_button/stores/buttonStore";

function App(): JSX.Element {
    const [remoteButtonCount] = useCount();

    return (
        <>
            <h1>Host Application</h1>
            <p>It is a host element that uses the state of a remote button. The remote button has been clicked {remoteButtonCount} times</p>
            <Button title="Remote Button"/>
        </>
    );
}

export default App;
