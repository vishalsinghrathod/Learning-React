// import Greeting from "./greeting"
// import Header from "./header";
// import Footer from "./footer";
// import Message from "./message";
// import Home from "./home";
// import Welcome from "./welcome";
// import React from "react";
// import Usergreeting from "./usergreeting";
// import Prop from "./prop";
// import Button from "./button";

// function App() {
//     // let elem = React.createElement("h1", null, "Almabetter");
//     return (
//         // <div>
//         //     <Message />
//         //     <Home />
//         //     <Footer />
//         //     <Header />
//         //     <Greeting />
//         //     <Welcome />
//         // </div>
//         // elem
//         // <h1>Almabetter2</h1>
//         <Usergreeting />

//     )


// }

// function App() {
//     return (
//         <>
//             <Prop name="Vishal" age={25} />
//             <Prop name="Jay" age={26} />
//             <Prop name="Neha" age={27} />
//             <Button btnName="ClickMe"/>
//             <Button btnName="Sign up"/>
//             <Button btnName="Explore"/>
//         </>
//     )
// }

// export default App;

import React from 'react';
import Child1 from './Child1';

function App() {
    const message = "Hello from App Component!";

    return (
        <div>
            <h1>Prop Drilling Example</h1>
            <Child1 message={message} />
        </div>
    );
}

export default App;
