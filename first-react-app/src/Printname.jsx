//1 way to catch data
// function Printname(props) {
//   return <h1>My Name is {props.fname}</h1>;
// }

//2 way to catch data
// function Printname(props) {
//   let myname = props.fname;
//   return <h1>My Name is {myname}</h1>;
// }

//3 way to catch data
function Printname({ fname }) {
  return <h1>My Name is {fname}</h1>;
}

export default Printname;
