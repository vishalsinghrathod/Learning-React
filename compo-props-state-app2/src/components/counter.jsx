import { useState } from "react"

function Counter(){

   let [count, setCount] = useState(0);
//    let count = arr[0]
//    let setCount = arr[1]
    return(
        <div>
            <h2>Count: {count}</h2>
            <button onClick={() => setCount(count + 1)}>Increase</button>
        </div>
    )
}
export default Counter;