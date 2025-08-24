import { useState } from "react";

function CounterThree() {
    let [count, setCount] = useState(0)

    const decrement = () => {
        if (count > 0) {
            setCount(count - 1)
        }
    }
    return (
        <div>
            <h1>Count: {count}</h1>
            <button onClick={() => setCount(count + 1)}>Increment</button>
            <button onClick={decrement}>Decrement</button>
        </div>
    )
}
export default CounterThree;