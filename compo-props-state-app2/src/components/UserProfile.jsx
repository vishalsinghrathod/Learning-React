import {useState} from "react";

function UserProfile(){
let [User, setUser] = useState({name: "Simran", age: 25})

return(
    <div>
        <h2>Name: {User.name}</h2>
        <h2>Age: {User.age}</h2>
        <button onClick={ ()=> setUser({...User, age: User.age +1}) }>Increase Age</button>
    </div>
)

}
export default UserProfile;