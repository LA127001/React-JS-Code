import { useState } from "react";

const UpdateObject = () =>{
     // const [name,setName] = useState('Ram');
     const [data, setData] = useState({
          name:"Hanuman",
          address :{
               city:"kishkindha",
               country:'Bharat'
          }
     })

     const getName = (val) =>{
        data.name=val;
        setData({...data})
     }
     const getCity = (val) =>{
       data.address.city = val;
       setData({...data,address:{...data.address,val}})
     }
return<>
  <h1>Updating Object in state</h1>
  <input type="text" placeholder="Update a name" onChange={(event) => getName(event.target.value)}/>
  <input type="text" placeholder="Update a city" onChange={(event) => getCity(event.target.value)}/>
  <h2>Name: {data.name}</h2>
  <h2>City: {data.address.city}</h2>
  <h2>Country: {data.address.country}</h2>

</>
}

export default UpdateObject;