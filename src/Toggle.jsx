import { useState } from "react";

const Toggle = () => {

     const [show, noShow] = useState(true);
  return <>
    <h1>Hello World</h1>
    <button onClick={()=> noShow(!show)}>Click me</button>      
    {
     show?<h1>React js</h1>:null
    }

  </>
}

export default Toggle;

// import { useState } from "react"

export const MultipleCond = () =>{

     const [count, setCount] = useState(0);
     return <>
       <h1>{count}</h1>
       <button onClick={() => setCount(count+1)}>Count increase</button>
       {
          count == 0 ? <h1>Condition 0</h1>:
          count == 1 ? <h1>Condition 1</h1>:
          count == 2 ? <h1>Condition 2</h1>:
          count == 3 ? <h1>Condition 3</h1>:
          count == 4 ? <h1>Condition 4</h1>:
          count == 5 ? <h1>Condition 5</h1>:<h1>Other Condition</h1>
       }
     </>
}


