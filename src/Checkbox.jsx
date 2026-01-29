import { useState } from "react";

const Skills = () => {
     const [back, setBack] = useState([]);

     const handleSkils = (event) => {
          console.log(event.target.value, event.target.checked)
          if (event.target.checked) {
               setBack([...back, event.target.value])
          }
          else {
               setBack([...back.filter((item) => item != event.target.value)])
          }
     }
     return <>
          <h3>Select your skills</h3>
          <input onChange={handleSkils} value= 'Node' type="checkbox" name="node" id="node" /> <label htmlFor="node">Node</label> <br /> <br />
          <input onChange={handleSkils} value='Nest' type="checkbox" name="nest" id="nest" /> <label htmlFor="nest">Nest</label> <br /> <br />
          <input onChange={handleSkils} value='Golang' type="checkbox" name="golang" id="golang" /> <label htmlFor="golang">Golang</label> <br /> <br />
          <input onChange={handleSkils} value='Rust' type="checkbox" name="rust" id="rust" /> <label htmlFor="rust">Rust</label> <br /> <br />

          <h3>{back.toString()}</h3>
     </>
}
export default Skills;

export const Genders = () =>{
     const [gender,setGender] = useState('female')
     return<>
      <h1>Radio</h1>

      <h4>Gender</h4>
      <input type="radio" name="gender" id="male" onChange={(event)=> setGender(event.target.value)} checked={gender == 'male'} value={"male"}/> <label htmlFor="male">Male</label>
      <input type="radio" name="gender" id="female" onChange={(event)=> setGender(event.target.value)} checked={gender == 'female'} value={"female"}/> <label htmlFor="female">Female</label>
      <h2>Selected Gender: {gender}</h2>
     </>
}


export const City = ()=>{
     const [city,setCity] = useState('aligarh')
     return<>
     <h1>Dropdown</h1>
     <h4>City</h4>
     <select defaultValue={"aligarh"} onChange={(event) => setCity(event.target.value)}>
          <option value="noida">Noida</option>
          <option value="delhi">Delhi</option>
          <option value="aligarh">Aligarh</option>
     </select>
     <h2>Selected City: {city}</h2>
     </>
}