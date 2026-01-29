import { useState } from "react"
import CollegeComponenet from "./College"
import { SubjectContext } from "./ContextData"

const ContextAPI = () => {
     const [subject, setSubject] = useState('')
     return <>
          <SubjectContext.Provider value={subject}>
               <select value={subject} onChange={(event) => setSubject(event.target.value)}>
                    <option value="">Select Value</option>
                    <option value="Mathematics">Mathematics</option>
                    <option value="Science">Science</option>
                    <option value="History">History</option>
                    <option value="Geography">Geography</option>
               </select>
               <h1>ContextAPI</h1>
               <br />
               <br />
               <hr />
               <button onClick={()=> setSubject('')}>Clear Subject</button>
               <CollegeComponenet />
          </SubjectContext.Provider>
     </>
}
export default ContextAPI