import UseToggle from "./useCustomHook";

const CustomHookExample = () =>{
     const [value, toggleValue] = UseToggle(false)
     console.log('Valued...',value)
return<>
  <button onClick={toggleValue}>Toggle Heading</button>
  <button onClick={()=> toggleValue(false)}>Hide Heading</button>
  <button onClick={()=> toggleValue(true)}>Show Heading</button>
  {
     value? <h1>Custom hook example here</h1>: null
  }
</>
}

export default CustomHookExample;