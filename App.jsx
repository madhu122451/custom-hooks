import React, { createContext, useContext } from "react";
const block = createContext();
const hook = () => { return useContext(block); };
const App = () => {
    const msg = "Madhu";

    return (
        <block.Provider value={msg}>
            <Component />
        </block.Provider>
    );
};
const Component = () => {
    return <Child />;
};
const Child = () => { return <Grand />; };
const Grand = () => {
    const msg1 = hook();
    return <p>Hello, {msg1}!</p>;
};
export default App;