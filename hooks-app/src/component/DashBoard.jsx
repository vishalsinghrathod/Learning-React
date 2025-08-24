import { useContext } from "react";
import UserContext from "../context/UserContext";

const DashBoard = () => {
    const user = useContext(UserContext);
    return <h1>Welcome, {user}</h1>;
}

export default DashBoard;