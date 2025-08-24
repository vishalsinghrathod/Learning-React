import { useState } from "react";

function UserInfo(){
    let [name, setName] = useState("Vishal");
    let [age, setAge] = useState(26);
  return(
    <div>
     <h2>Name: {name}</h2>
     <h2>Age: {age}</h2>

     <button onClick={() => setAge(age + 1)}>Increase Age</button>
    </div>
  )
}

export default UserInfo;