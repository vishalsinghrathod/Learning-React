// import FetchData from "./FetchData";
// import SecondArg from "./SecondArg";

// function App(){
// return(
//   // <FetchData />
//   // <SecondArg />
// )
// }
// export default App;


import CounterDashboard from "./component/CounterDashboard";
import DashBoard from "./component/DashBoard";
import CounterProvider from "./context/CounterContext";
import UserProvider from "./context/UserProvider";

function App() {
  return (
   //   <UserProvider>
   //      <DashBoard />
   //   </UserProvider>

     <CounterProvider>
       <CounterDashboard />
     </CounterProvider>

  )
}

export default App;