import { Link, Outlet } from "react-router-dom"

function DashBoard() {
    return (
        <div>
            <h1>DashBoard</h1>
            <nav>
                <Link to="profile">Profile</Link> | <Link to="settings">Settings</Link>
            </nav>
            <Outlet />
        </div>
    )
}
export default DashBoard;
