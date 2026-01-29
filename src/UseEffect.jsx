import { useEffect, useState } from "react"

const Hooks_useeffect = () =>{
     const [count,setCount]= useState(0);
     const [data,setData] = useState(0)
   
     function callonce() {
          console.log("Call once")
     }
     function callCounter(){
          console.log("Call counter: ", count, data)
     }
     useEffect(()=>{
          // callonce();
          callCounter();

     },[count,data])


     useEffect (()=>{
          callonce();
     })

     useEffect(()=>{
          return ()=>{
               console.log('Unmount phase only')
          }
     })
return (
     <div>
      <h1>useEffect hooks</h1>
      <button onClick={() => setCount(count+1)}>Counter:{count}</button>
      <button onClick={() => setData(data+1)}>Data:{data}</button>
     </div>
)
}
export default Hooks_useeffect