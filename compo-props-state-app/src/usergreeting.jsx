function Usergreeting(){
    // const isLoggedIn = true;

    // if(isLoggedIn){
    //     return <h2>welcome back, User!</h2>
    // } else{
    //     return <h2>Please Log in.</h2>
    // }

    //ternary operator
    // return(
    //     <h2>{isLoggedIn ? "welcome back, User!" : "Please Log in."}</h2>
    // )


// Logical AND
  let showMessage = true;
  return (
    <div>
        <h1>Welcome</h1>
        {showMessage && <p>This is an important message</p>}
    </div>
  )
    
}
export default Usergreeting;