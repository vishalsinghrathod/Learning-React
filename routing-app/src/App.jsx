// import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

// function Home() {
//   return <h2>Home Page</h2>
// }

// function About() {
//   return <h2>About page</h2>
// }


// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <nav>
//           <Link to="/">Home</Link> | <Link to="/about">About</Link>
//         </nav>
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//         </Routes>
//       </BrowserRouter>
//     </>
//   )
// }
// export default App;

// import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
// import DashBoard from "./DashBoard"
// import Profile from "./Profile"
// import Settings from "./Settings"

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <nav>
//           <Link to="/dashboard">Go to Dashboard</Link>
//         </nav>
//         <Routes>
//           <Route path="/dashboard" element={<DashBoard />}>
//             <Route path="profile" element={<Profile />} />
//             <Route path="settings" element={<Settings />} />
//           </Route>
//         </Routes>
//       </BrowserRouter>


//     </>
//   )
// }
// export default App;

// import { BrowserRouter, Routes, Route, Link, Outlet, useParams } from "react-router-dom"

// function DashBoard() {
//   return (
//     <>
//       <h1>DashBoard</h1>
//       <nav>
//         <Link to="Profile">Profile</Link> | <Link to="Settings">Settings</Link> | <Link to="users/101">UserDetails</Link>
//       </nav>
//       <Outlet />
//     </>
//   )
// }

// function Profile() {
//   return <h2>Profile page</h2>
// }

// function Settings() {
//   return <h2>Settings Page</h2>
// }

// function UserDetails() {
//   const { userId } = useParams()
//   return <h2>User Details for User ID: {userId}</h2>
// }

// function Home() {
//   return <h1>welcome to Home Page.</h1>
// }

// function NotFound() {
//   return <h1>404 - page not found</h1>
// }

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/dashboard" element={<DashBoard />}>
//           <Route path="profile" element={<Profile />} />
//           <Route path="settings" element={<Settings />} />
//           <Route path="users/:userId" element={<UserDetails />} />
//         </Route>
//         <Route path="*" element={<NotFound />} />
//       </Routes>
//     </BrowserRouter>
//   )
// }
// export default App;



// Activity : 1

// import { BrowserRouter, Routes, Route, Link } from "react-router-dom"

// function Home() {
//   return <h2>Welcome to Book Store.</h2>
// }

// function Books() {
//   return <h2>Explore our Book Collection</h2>
// }

// function App() {
//   return (
//     <>
//       <BrowserRouter>
//         <nav>
//           <Link to="/">Home</Link> | <Link to="/books">Books</Link>
//         </nav>
//         <hr />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/books" element={<Books />} />
//         </Routes>

//       </BrowserRouter>
//     </>
//   )
// }
// export default App;

// Activity 2
// Library Component
//     nav
//         link - Authors
//         link - Genres

//     Outlet


// Compontnt - Authors

// Component - Genres

// Component - App
//     nav
//         link - library

//     routes
//         route - library
//             route - authors
//             route - genres

import { BrowserRouter, Routes, Route, Link, Outlet } from "react-router-dom"

function Library() {

}

function Authors() {

}

function Genres() {

}

function App() {

}
export default App;