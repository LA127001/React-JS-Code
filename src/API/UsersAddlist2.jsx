import { useState } from "react";

const UserAddLIST = () =>{
    const [name,setName] = useState('')
    const [age,setAge] = useState('')
    const [email,setEmail] = useState('')
    const createUser = async () =>{
     console.log(name,age,email)
     const url = "http://localhost:3000/users";
     let response = await fetch(url, {
          method:"POST",
          body:JSON.stringify({name,age,email})
     })

     response = await response.json()
     if(response){
          alert("Add new users")
     }
    }
     return <>
     <div style={{textAlign:"center"}}>
     <h1>Add new user</h1><br /><br />
     <input type="text" onChange={(e)=>setName(e.target.value)} placeholder="Enter the name" /><br /><br />
     <input type="text" onChange={(e)=>setAge(e.target.value)} placeholder="Enter the age" /><br /><br />
     <input type="text" onChange={(e)=>setEmail(e.target.value)} placeholder="Enter the email"/><br /><br />
     <button onClick={createUser}>Submit</button>

     </div>
    
    {/* <hr />
    <br /><br />
     <li>{name}</li>
     <li>{age}</li>
     <li>{email}</li> */}

     </>
}

export default UserAddLIST;