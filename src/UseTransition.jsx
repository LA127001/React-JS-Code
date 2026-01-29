import { useTransition } from "react";
const UseTransition = () =>{
     const [pending,startTransition] = useTransition();

     const handleButton = ()=>{
          startTransition(async ()=>{
               await new Promise (res => setTimeout(res,5000))
          })
     }
 return<>
 <h1>UseTransition</h1>
 {
     pending?
     <img style={{width:"300px"}} src="https://static.vecteezy.com/system/resources/thumbnails/059/028/890/small_2x/animation-loading-symbol-with-gray-and-black-dots-video.jpg" alt="" />: null
 }
 <button disabled={pending} onClick={handleButton}>Click</button>
 </>
}

export default UseTransition;