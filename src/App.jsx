import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [sum, setsum] = useState("sum");
  let[sub ,setSub]=useState("subtraction");
  let[mul,setMultiplication]=useState("multiplication");
  let[div,setDivision]=useState("division");

  let sumValue =()=>{
 let a= Number(prompt("enter the value"));
    let b= Number(prompt("enter second value"));
    sum=a+b;
    console.log("sum of numbers",sum);
    setsum(sum);
  }
  let subtract=()=>{
    let c=Number(prompt("enter the number"));
    let d=Number(prompt("enter the second number"));
    sub =c-d;
    console.log("subtraction of the number",sub)
    setSub(sub);


  }
   let multiplication=()=> {
    let x=Number(prompt("enter the first number"));
    let y=Number(prompt("enter the second number"));
    mul=x*y;
    console.log("multiplication of numbers",mul);
    setMultiplication(mul);
  }
  let division=()=>{
    let g=Number(prompt("enter the second number"));
    let r=Number(prompt("enter the second number"));
    div=g/r;
    console.log("division of numbers",div);
    setDivision(div);

  }

  return (
    <>
   
    <h1>This is my first project</h1>
   <button onClick={sumValue}> Addition</button>
   <button onClick={subtract}>Subtraction </button>
   <button onClick={multiplication}>Multiplication</button>
   <button onClick={division}>Division</button>
    
    </>
  )
}

export default App
