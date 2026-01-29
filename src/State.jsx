import { useState } from "react"

const States = () =>{
     const [fruits, setFruits] = useState("Apple");
     const changeFruits = () =>{
          setFruits("Banana")
     }
     return (
          <div>
               <h1>State in react js</h1>
               <h1>{fruits}</h1>
               <button onClick={changeFruits}>change a fruits</button>

          </div>
     )
}
export default States


export const CounterPlus = () =>{
     const [value, setValue] = useState(0);
     const [rvalue, setRvalue] = useState(10);
     
     return (
          <div>
               <h1>Counter {value}</h1>
               <button onClick={()=> setValue(value + 1)}>Update a count</button>
               <button onClick={()=> setValue(value - 1)}>down a count</button>

               <h1>Counter {rvalue}</h1>
               <button onClick={()=> setRvalue(rvalue - 1)}>Down a count</button>
               <button onClick={() => setRvalue(rvalue + 1)}>Update</button>

          </div>
     )
}
