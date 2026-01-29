import { useState } from "react";

const UpdateArray = () =>{
     const [name,setName] = useState([
          'Tony', 'Thor', "Captain"
     ])

     const [dataDetails, setDataDetails] = useState([
          {name:'Tony', age:29},
          {name:'Thor', age:150},
          {name:'Captain', age:30}
     ])

     const updateLastName = (val) =>{
       name[name.length-1] = val;
       setName([...name])
     }
     const updateLastAge = (val) =>{
       dataDetails[dataDetails.length-1].age = val;
       setDataDetails([...dataDetails])
     }
     return<>

     <h1>Updating Array in state</h1>
     <input type="text" placeholder="update the last name" onChange={(e) => updateLastName(e.target.value)} />
     {name.map ((item,index) =>(
          <h3 key={index}>{item}</h3>
     ))}

     <hr />
      <input type="text" placeholder="update the last age" onChange={(e) => updateLastAge(e.target.value)} />
     {dataDetails.map((item,index)=>(
       <h3 key={index}>{item.name}, {item.age}</h3>
     ))}
     </>
}

export default UpdateArray;