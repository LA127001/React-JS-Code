import { useEffect, useState } from "react"

const Clock = () => {
     const [color, Setcolors] = useState('blue')
     return (
          <div>
               <h1>Clock Project</h1>

               <select name="color" id="color" defaultValue={color} onChange={(event => Setcolors(event.target.value))}>
                    <option value={"blue"}>Blue</option>
                    <option value={"green"}>Green</option>
                    <option value={"red"}>Red</option>
                    <option value={"orange"}>Orange</option>

               </select>

               <Time color={color}/>
          </div>
     )
}

export default Clock

export const Time = ({color}) =>{
     const [clock, SetClock] = useState(0)

     useEffect (()=>{
          setInterval(() => {
               SetClock(new Date(). toLocaleTimeString())
          }, 1000);
     })
     return (
          <div>
               <h1 style={{color:color, backgroundColor:'black', width: '170px', padding:'10px', borderRadius:'10px'}}>{clock}</h1>
          </div>
     )
}