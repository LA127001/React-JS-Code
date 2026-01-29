/* eslint-disable react-hooks/immutability */
import { useEffect, useState } from "react";

const IntegrateJSON = () => {
     const url = "http://localhost:3000/users";
     const [userData, setUserData] = useState([]);
     const[loading,setLoading] = useState(false)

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
     return <>
          <h1>Integrate JSON Server API and Loader</h1>
          {
               !loading?
               userData && userData.map((response, key) => (
                    <table border="2" cellPadding="3" cellSpacing="1">


                         <tbody>
                              <tr key={key}>
                                   <td>{response.name}</td>
                                   <td>{response.age}</td>
                                   <td>{response.email}</td>
                              </tr>
                         </tbody>
                    </table>
               )):<h1>Data Loading.......</h1>
          }
     </>
}

export default IntegrateJSON