import { useContext } from "react";
import { CounterContext } from "../context/CounterContext";

const CounterDashboard = () => {
    const { count, increment, decrement, theme, toggleTheme } = useContext(CounterContext);

    const dashboardStyle = {
       backgroundColor: theme === "light" ? "white" : "black",
       color: theme === "light" ? "black" : "white",
       padding: "20px",
       borderRadius: "10px",
       textAlign: "center"
    }

    return (
        <div style={dashboardStyle}>
            <h1>Count: {count}</h1>
            <button onClick={increment} style={{margin: "5px"}}>increment</button>
            <button onClick={decrement} style={{margin: "5px"}}>decrement</button>
            <br />
            <button onClick={toggleTheme} style={{margin: "5px"}}>
              switch to {theme === "light" ? "dark" : "light"} Theme
            </button>
        </div>
    )
}
export default CounterDashboard;