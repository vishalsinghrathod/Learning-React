import Counter from "./components/counter";
import UserInfo from "./components/userInfo";
import UserProfile from "./components/Userprofile";
import Toggle from "./components/Toggle";
import CounterTwo from "./components/CounterTwo";
import CounterThree from "./components/CounterThree";
import WithBorder from "./components/WithBorder";
import SimpleComponent from "./components/SimpleComponent";
import NewComponent from "./components/NewComponent";






function App() {
const EnhancedComponent = WithBorder(SimpleComponent)
const EnhancedUserInfo = WithBorder(UserInfo)
const EnhancedNewComponent = WithBorder(NewComponent)

  return (
    <>
      {/* <Counter /> */}
      {/* <UserInfo /> */}
      {/* <UserProfile />
      <Toggle />
      <CounterTwo />
      <CounterThree /> */}
      {/* <SimpleComponent /> */}
      <EnhancedComponent />
      <EnhancedUserInfo />
      <EnhancedNewComponent />
      
      
    </>


  )
}
export default App;