// function Prop(props){
//     return(
//         <h1>Hello {props.name} and {props.age}</h1>
//     )
// }
// export default Prop;

//props Destructuring
function Prop({name, age}){
    return(
        <h1>Hello {name} and {age}</h1>
    )
}
export default Prop;
