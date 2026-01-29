

const Curly = () =>{
     let name = "Harry";
     let a = 10;
     let b = 20;

     let sums = (x,y) => {return x+y;}
     let operation = (x,y,op) =>{
          if(op == "+") return x+y;
          else if(op == "-") return x-y;
          else return"Not found";
     }

     let obj = {
          name : "Laks",
          email: "laks@gmail.com",
          age: 23
     }

     let userArr = ['Ram', 'Sham', 'Hanuman']

     let imageSample = "https://www.pixelstalk.net/wp-content/uploads/2016/07/3840x2160-Images-Free-Download.jpg"

   return(
     <div>
          <h1>{name?name:"user not found"}</h1>
          <h1>{a + b}</h1>
          <h1>{sums(23,22)}</h1>
          <h1>{operation(23,633,"+")}</h1>
          <h1>{obj.email}</h1>
          <h1>{userArr[2]}</h1>
          <input type="text" value={name} />
          <h1><img src={imageSample} width={700}/></h1>
     </div>
   )
}

export default Curly;


