import UserData from "./UserData"

     const userData = [{
          name: "ram",
          age: 21,
          email: 'ram@test.com',
          id: 1
     },
     {
          name: "shyam",
          age: 20,
          email: 'shyam@test.com',
          id: 2
     },
     {
          name: "shiv",
          age: 30,
          email: 'shiv@test.com',
          id: 3
     },
     {
          name: "vishnu",
          age: 29,
          email: 'vishnu@test.com',
          id: 4
     }
     ]

const LoopwithMap = () => {

     return <>
          <h1>Loop in jsx with map function</h1>

          <table border='1'>
               <thead>
                    <tr>
                         <td>ID</td>
                         <td>Name</td>
                         <td>Email</td>
                         <td>Age</td>
                    </tr>
               </thead>

               <tbody>
                    {
                         userData.map((users) => (
                              <tr key={users.id}>
                                   <td>{users.id}</td>
                                   <td>{users.name}</td>
                                   <td>{users.email}</td>
                                   <td>{users.age}</td>
                                   
                              </tr>
                         ))
                    }
               </tbody>
          </table>
     </>
}

export default LoopwithMap


export const Resuseloop = () =>{
     return<>
     
      {userData.map((user)=>(
          <div key={user.id}>

               <UserData data = {user} />
          </div>
      )       
      )}
     </>
}