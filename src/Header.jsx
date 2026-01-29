import './Header.css'
function Header(){
     return (
          <header>
               <div className="logo">Hello</div>
               <nav>
                    <ul>
                         <li>Home</li>
                         <li>About</li>
                         <li>Service</li>
                         <li>Contact</li>
                    </ul>
               </nav>
               <div className="buttons">
                    <button className="signup">SignUp</button>
               </div>
          </header>
     )
}

export let Footer = () =>{
  return(
     <h1>Footer</h1>
  )
}

export let SideNav = () =>{
     return (
          <h1>Side Navbar</h1>
     )
}

export let key = "lkjdlfjlkjlsdjfkjasdlf";
export default Header