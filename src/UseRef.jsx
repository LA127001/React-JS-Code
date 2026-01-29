import { useRef } from "react";

const UseRef = () =>{
     const inputRef = useRef(null);
     const h1Ref = useRef(null);
     const inputHandler = ()=>{
          console.log(inputRef)
          inputRef.current.focus()
          inputRef.current.style.color='red'
          inputRef.current.placeholder='enter the password'
          inputRef.current.value = '123'
     }
     
     const toggle = () =>{
          if(inputRef.current.style.display!='none'){

               inputRef.current.style.display='none'
          }
          else{
               inputRef.current.style.display='inline'
          }
     }

     const handler = () =>{
          h1Ref.current.style.color='red'
     }
     return <>
     <h1>useRef</h1>
     <button onClick={toggle}>toggle</button>
     
     <input type="text" placeholder="Enter the userName" ref={inputRef}/>
     <button onClick={inputHandler}>Focus on input field</button>

     <h1 ref={h1Ref}>Hello world</h1>
     <button onClick={handler}>button</button>
     
     </>
}

export default UseRef;