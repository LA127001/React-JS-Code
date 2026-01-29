import { useState } from "react";

const SimpleValidation = () => {
     // const [username, setUserName] = useState('');
     // const [password, setPassword] = useState('');
     const [usernameErr, setUserNameErr] = useState('');

     const [passwordErr, setPasswordErr] = useState('');

     const handleName = (e) => {
          if (e.target.value.length > 7) {
               setUserNameErr("Please enter valid name only 7 character allowed")
          }
          else {
               setUserNameErr()
          }
     }
     const handlePassword = (e) => {
          let regex = /^[A-Z0-9]+$/i;
          if (regex.test(e.target.value)) {
               setPasswordErr()
          }
          else {
               setPasswordErr("Please enter valid password not allowed special character")
          }
     }
     return <>
          <input type="text" onChange={handleName} placeholder="Enter the username" /> <span>{usernameErr && usernameErr}</span><br /><br />
          <input type="text" onChange={handlePassword} placeholder="Enter the password" /><span>{passwordErr && passwordErr}</span><br /><br />
          <button disabled={usernameErr || passwordErr}>Login</button>
     </>
}
export default SimpleValidation;