import {useSelector, useDispatch} from "react-redux"
import { increment, decrement, reset } from "./CounterAction"

const Counter = () => {
    const count = useSelector((state) => state.count)
    const dispatch = useDispatch()

    return (
        <div>
            <h1>Redux Counter</h1>
            <h2>Count: {count}</h2>
            <button onClick={()=>dispatch(increment)}>Increment</button>
            <button onClick={()=>dispatch(decrement)}>Decrement</button>
            <button onClick={()=>(reset)}>Reset</button>
        </div>
    )
}
export default Counter;