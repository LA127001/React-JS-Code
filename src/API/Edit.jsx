/* eslint-disable react-hooks/exhaustive-deps */
 
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

const EditList = () => {

     const { id } = useParams();
     let navigate = useNavigate();
     const url = 'http://localhost:3000/users'
     const [name, editName] = useState('');
     const [age, editAge] = useState('');
     const [email, editEmail] = useState('');

     useEffect(() => {
          getUserDetails();
     }, [])

     let getUserDetails = async () => {
          let response = await fetch(url + '/' + id)
          response = await response.json();
          editName(response.name)
          editAge(response.age)
          editEmail(response.email)
     }

     let editUserDetails = async () => {
          let response = await fetch(url + '/' + id, {
               body: JSON.stringify({ name, age, email }),
               method: 'PUT'
          })
          response = await response.json();
          if (response) {
               navigate('/')
          }
     }
     return <>
          <div style={{ textAlign: 'center' }}>
               <h1>Edit Page</h1><br />

               <input type="text" onChange={(e) => editName(e.target.value)} value={name} /><br /><br />
               <input type="text" onChange={(e) => editAge(e.target.value)} value={age} /><br /><br />
               <input type="text" onChange={(e) => editEmail(e.target.value)} value={email} /><br /><br />
               <button onClick={editUserDetails}>Edit Page</button>
          </div>
     </>
}

export default EditList;