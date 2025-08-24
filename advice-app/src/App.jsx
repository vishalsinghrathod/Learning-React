import { useState } from "react";
import Message from "./Message";
import './App.css';

function App() {
  let [advice, setAdvice] = useState("");
  let [count, setCount] = useState(0);

  async function getAdvice() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json()
    setAdvice(data.slip.advice)
    setCount(count + 1)

  }

  return (
    <div className="container">
      <h1>Advice: {advice}</h1>
      <button className="get-advice-button original-button" onClick={getAdvice}>getAdvice</button>
      <Message count={count} />
    </div>
  )
}
export default App;