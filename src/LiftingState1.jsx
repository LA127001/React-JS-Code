const LiftingState1 = ({ setUser }) => {
     return <>
          <h1>Add User</h1>
          <input type="text" onChange={(event) => setUser(event.target.value)} placeholder="Enter User Name" />
          <hr />

     </>
}
export default LiftingState1;