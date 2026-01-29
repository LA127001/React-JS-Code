// import React, { useState } from "react";
// import { useRef } from "react"
import Excerse from "./Practice";
import Curly from "./Curly";
import States, { CounterPlus } from "./State";
import Toggle, { MultipleCond } from "./Toggle";
import PropsEx, { DefaultProps, PropsWithArr, PropswithEvent } from "./Props";
import Wrapper from "./Wrapper";
import InputField from "./Input";
import ControlledComp from "./ControlledComponent";
// import Skills from "./checkbox";
import Skills, {City, Genders} from "./checkbox";
import LoopwithMap, { Resuseloop } from "./Loop";
import Clock from "./Clock_project";
import Hooks_useeffect from "./UseEffect"
import UseRef from "./UseRef";
import PassFunctionasProps from "./PassFunction";
import ForwardRefs from "./ForwardRef";
import UseFormStatus from "./UseFormStatus";
import UseTransition from "./UseTransition";
import PureComponent from "./PureComponent";
import DerivedState from "./DerivedState";
// import { useState } from "react";
import LiftingState1 from "./LiftingState1";
import LiftingState2 from "./LiftingState2";
import UpdateObject from "./UpdateObject";
import UpdateArray from "./UpdateArray";
import CustomHookExample from "./CustomHookpart2";
import ContextAPI from "./contextAPi/ContextAPI";
import GetAPI from "./API/GetAPI";
import IntegrateJSON from "./API/IntegerateJSON";
import RoutesUserList from "./API/List";
import { NavLink, Route, Routes } from "react-router";
import UserAddLIST from "./API/UsersAddlist2";
import EditList from "./API/Edit";
import SimpleValidation from "../SimpleValidation";

// import Header, { Footer, key, SideNav } from "./Header";

function App(){
      // let name = "react js";
      // let age = 29;
      // let email = "react@gmail.com";

      // let username = {
      //   name : "react js",
      //   age : 29,
      //   email: "react@gmail.com"
      // }
      // let username2 = {
      //   name : "react js",
      //   age : 29,
      //   email: "react@gmail.com"
      // }

      // let userArr = ["Ram", "Sita", "Hanuman", "Shyam", "Shiv"];
      // const [studentnam,setName] = useState ();

      // const[display, setDisplay] = useState(true);
      // const displayName = (name) =>{
      //   alert(name);
      // }

      // const getUser = () =>{
      //   console.log("get user function called")
      // }
    

  //  const [users, setUser] = useState('')
  return(
    <div>
      {/* <Header/> */}
      {/* <h1>Hello world</h1> */}
      {/* <h2>Hello world</h2> */}
      {/* <p>{React.version}</p> */}
      {/* <Fruits/>
      <Colors/>
      <Footer/>
      <SideNav/>
      <h1>{key}</h1> */}
      {/* <Excerse/> */}
      {/* <Curly/> */}
      {/* <States/>
      <CounterPlus/> */}
      {/* <Toggle/> */}
      {/* <MultipleCond/> */}


    {/* p */}

      {/* <PropsEx name = "REACT js" age = {29} email = "react@gmail.com"/> props pass with arguments */}
      {/* <PropsEx name = {name} age = {age} email = {email}/> props pass with variables */}
      {/* <PropsEx user = {username}/>
      <PropsEx user = {username2}/> */}
      {/* <PropsWithArr name = {userArr}/> */}
      {/* <PropsWithArr name = {userArr[0]}/>
      <PropsWithArr name = {userArr[1]}/>
      <PropsWithArr name = {userArr[2]}/>
      <PropsWithArr name = {userArr[3]}/> */}

      {/* <PropswithEvent name = "sam"/> */}
      {/* { studentnam && <PropswithEvent name = {studentnam}/>}
      <button onClick={() => setName("Ram")}>Update the name</button> */}

      {/* <DefaultProps name = "Ram"/>
      <DefaultProps /> */}

      {/* <Wrapper color="orange">
        <h1>Hello Ram</h1>
      </Wrapper>
      <Wrapper color="green">
        <h1>Hello Ram</h1>
        <h2 style={{color:"red"}}>Login</h2>
      </Wrapper> */}

     {/* <InputField/> */}
     {/* <ControlledComp/> */}
       {/* <Skills/> */}

       {/* <Genders/>
       <City/> */}

       {/* <LoopwithMap/> */}
       {/* <Resuseloop/> */}

       {/* <Clock/> */}
       {/* <Hooks_useeffect/> */}
       {/* {
        display? 
        <Hooks_useeffect/>:null
       }

       <button onClick={()=> setDisplay(!display)}>Toggle</button> */}

       {/* <UseRef/> */}
       {/* <PassFunctionasProps displayName={displayName} name='Ram' getUser={getUser}/>
       <PassFunctionasProps displayName={displayName} name='Shyam' getUser={getUser}/>
       <PassFunctionasProps displayName={displayName} name='Hanuman' getUser={getUser}/>
       <PassFunctionasProps displayName={displayName} name='Shiv' getUser={getUser}/> */}


       {/* <ForwardRefs/> */}
       {/* <UseFormStatus/> */}
       {/* <UseTransition/> */}
      {/* <PureComponent/> */}
      {/* <DerivedState/> */}
      {/* <LiftingState1 setUser={setUser}/>
      <LiftingState2 user = {users}/> */}

      {/* <UpdateObject/> */}
      {/* <UpdateArray/> */}


      {/* <CustomHookExample/> */}

      {/* <ContextAPI/> */}
      {/* <GetAPI/> */}
      {/* <IntegrateJSON/> */}
      {/* <RoutesUserList/> */}
    {/* <ul style={{display:"flex", justifyContent:"space-around", padding:'10px'}}>
      <li><NavLink to="/">Home</NavLink></li>
      <li><NavLink to="/add">Add user</NavLink></li>
     </ul>
     <Routes>
      <Route path="/" element={<RoutesUserList/>}/>
      <Route path="/add" element={<UserAddLIST/>}/>
      <Route path="/edit/:id" element={<EditList/>}/>
     </Routes> */}

     <SimpleValidation/>


    </div>
  )
}

// let Fruits = () =>{
//   return (
//     <h1>Apple</h1>
//   )
// }

// let Colors = () =>{
//   return (<h1>Dark Green</h1>)
// }
// console.log(React.version);
export default App