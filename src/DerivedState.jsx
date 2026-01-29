import { useState } from "react"

const DerivedState = () =>{
     const [users, setusers] = useState([]);
     const [user, setuser] = useState('');
     let handleAddUser = ()=>{
          setusers([...users, user])
     }
     const total = users.length;
     const last = users[users.length-1]
     const unique = [... new Set(users)].length
return<>
<h1>Total user: {total}</h1>
<h1>Last user: {last}</h1>
<h1>Unique user: {unique}</h1>
<input type="text" onChange={(event)=>{setuser(event.target.value)}} placeholder="add new user" />
<button onClick={handleAddUser}>Add user</button>
{
     users.map((item,index)=>(
          <h4 key={index}>{item}</h4>
     ))
}
</>
}
export default DerivedState