import { useRef } from "react"
import UserInputForwardProp from "./UserInputEX"


const ForwardRefs = () =>{
     const inputRef = useRef(null)

     const updateMe = ()=>{
          inputRef.current.value = 1000
          inputRef.current.focus()
          inputRef.current.style.color='red'
     }
     return <>
     <UserInputForwardProp ref ={inputRef}/>
     <button onClick={updateMe}>Update the input field</button>
     </>
}

export default ForwardRefs