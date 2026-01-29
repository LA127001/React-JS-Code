import { useState } from "react";
// import { send } from "vite";

const ControlledComp = () =>{
  const [name,setName] = useState('');
  const [email,setEmail] = useState('');
  const [password,setPassword] = useState('');

  const sendData = () =>{
     console.log(name)
     console.log(email)
     console.log(password)
  }
     return<>
     <form action="#">
          <input type="text" placeholder="Enter name" value={name} onChange={(event)=> setName(event.target.value)}/> <br /> <br />
          <input type="text" placeholder="Enter email" value={email} onChange={(event) => setEmail(event.target.value)}/> <br /> <br />
          <input type="password" placeholder="Enter password" value={password} onChange={(event) => setPassword(event.target.value)}/> <br /> <br />
          <button onClick={sendData}>Submit</button>
          <button onClick={()=>{ setName(''); setEmail(''); setPassword()}}>Clear</button>

          <h1>{name}</h1>
          <h1>{email}</h1>
          <h1>{password}</h1>
     </form>
     </>
}

export default ControlledComp