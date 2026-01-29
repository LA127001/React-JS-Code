const PassFunctionasProps = ({displayName, name, getUser}) => {

  return<>
  <button onClick={()=> displayName(name)}>Display User</button>
  <button onClick={()=> getUser()}>GetUser</button>
  </>
}

export default PassFunctionasProps;