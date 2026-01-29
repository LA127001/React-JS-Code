// const PropsEx = ({name, age, email}) =>{
const PropsEx = ({ user }) => {
     return <>
          <h1>Hello World</h1>
          <br />
          <h1>Name: {user.name}</h1>
          <h1>age: {user.age}</h1>
          <h1>email: {user.email}</h1>
          hr
     </>
}

export default PropsEx;


export const PropsWithArr = ({ name }) => {

     return <>
          <h1>{name}</h1>
     </>
}


export const PropswithEvent = ({ name }) => {
     return <>
      <h1>Name : {name}</h1>
     </>
}

export const DefaultProps = ({name = "New user"}) =>{
     return <>
       <h1>Hello, {name} </h1>
     </>
}