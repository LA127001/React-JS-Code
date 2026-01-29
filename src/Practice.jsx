
let fruits = (name) => {
     alert(name)
}

let Excerse = () => {
     function clickme() {
          alert("hello world")
     }

     //    let fruits = (name) =>{
     //           alert(name)
     //      }
     return (
          <div>
               <h1>Hello world</h1>
               <img src="https://www.pixelstalk.net/wp-content/uploads/2016/07/3840x2160-Images-Free-Download.jpg" alt="Internet pic" width={500} />

               <ul>
                    <li>Invent new traffic lights</li>
                    <li>Rehearse a movie scene</li>
                    <li>Improve the spectrum technology</li>
               </ul>

               <button onClick={clickme}>Click me</button>
               <button onClick={() => fruits("Guava")}>Click me</button>
          </div>
     )
}

export default Excerse;