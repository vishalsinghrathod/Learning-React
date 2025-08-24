import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Home from "./Home"
import About from "./About"
import Footer from "./Footer"
import Counter from "./Counter"

function App() {
  // return (
  //   <>
  //     <BrowserRouter>
  //       <nav>
  //         <Link to="/">Home</Link> | <Link to="/about">About</Link> | <Link to="/footer">Footer</Link>
  //       </nav>
  //       <Routes>

  //         <Route path="/" element={<Home />} />
  //         <Route path="/about" element={<About />}/>
  //         <Route path="/footer" element={<Footer />} />

  //       </Routes>
  //     </BrowserRouter>


  //   </>
  // )

  return(
    <div>
      <Counter />
    </div>
  )
}
export default App;