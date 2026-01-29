import { useEffect, useState } from "react";

const GetAPI = () => {
   const url = "https://dummyjson.com/users";
   const [userData, setUserData] = useState([]);

   useEffect(() => {
      // eslint-disable-next-line react-hooks/immutability
      getUserDetails();
   }, [])
   async function getUserDetails() {
      let response = await fetch(url);
      response = await response.json()
      //   console.log(response.users)
      setUserData(response.users)


   }
   return <>
      <h1>Get API</h1>

      {
         userData && userData.map((users) => (
            <table border="2" cellPadding="3" cellSpacing="1">


               <tbody>
                  <tr>
                     <img src={users.image} alt="usrData" />
                     <td>{users.firstName}</td>
                     <td>{users.lastName}</td>
                     <td>{users.age}</td>
                     <td>{users.email}</td>
                     <td>{users.gender}</td>
                     <td>{users.company.title}</td>
                     <td>{users.company.department}</td>
                  </tr>
               </tbody>
            </table>

         ))
      }
   </>
}

export default GetAPI;