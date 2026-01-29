import { useState } from "react";

const InputField = () =>{
  const [val1,setVal1] = useState("");
  const [val2,setVal2] = useState("");
  const [val3,setVal3] = useState("");

  let history = () =>{
     console.log(val1);
     console.log(val2);
     console.log(val3);
  }
  return <>

  <div>
     <h1>Get the input field</h1>
     {/* <input type="text" value={val} onChange={(event)=>setVal(event.target.value)} placeholder="Enter your name" /> */}
     {/* <h1>{val}</h1> */}
     {/* <button onClick={()=> setVal1("")}>Clear input</button> */}

     <input type="text" value = {val1} onChange={(event)=>setVal1(event.target.value)} placeholder="Enter your name" /> <br /> <br />
     <input type="text" value = {val2} onChange={(event)=>setVal2(event.target.value)} placeholder="Enter your email" /> <br /> <br />
     <input type="text" value = {val3} onChange={(event)=>setVal3(event.target.value)} placeholder="Enter your phone" /> <br /> <br />
     {/* {history(val1,val2,val3)} */}

     <button onClick={history}>Print in console</button>

  </div>
  </>
}
export default InputField;