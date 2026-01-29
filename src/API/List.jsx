//Routes for users list & add user UI

/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";

const RoutesUserList = () => {
     const url = "http://localhost:3000/users";
     const [userData, setUserData] = useState([]);
     const[loading,setLoading] = useState(false)
     let navigate = useNavigate();

     useEffect(() => {
          setLoading(true)
          getDetails();
     }, [])

     async function getDetails() {
          let response = await fetch(url);
          response = await response.json()
          // console.log(response)
          setUserData(response)
          setLoading(false)
     }

     const deleteUser = async (id)=>{
         let response = await fetch(url +"/" + id,{
          method:'DELETE'
         })
         response = await response.json();
         if(response){
          alert("User Delete")
          getDetails();
         }
     }

     const editUser = (id)=>{
          navigate("/edit/"+id)
          // let response = await fetch(url+'/edit'+id)
          // response = await response.json();

          
     }
     return <>
          <h1>Routes for users list & add user UI</h1>
          {
               !loading?
               userData && userData.map((response, key) => (
                    <table cellPadding="5" cellSpacing="3"  key={key}>
                         <tbody>
                              <tr>
                                   <td>{response.id}</td>
                                   <td>{response.name}</td>
                                   <td>{response.age}</td>
                                   <td>{response.email}</td>
                                   <td>
                                        <button onClick={()=>deleteUser(response.id)}>Delete</button>
                                        <button onClick={()=>editUser(response.id)}>Edit</button>
                                   </td>
                                   
                              </tr>
                         </tbody>
                    </table>
               )):<h1>Data Loading.......</h1>
          }
     </>
}

export default RoutesUserList