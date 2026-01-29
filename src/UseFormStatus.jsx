import { useFormStatus } from "react-dom";
const UseFormStatus = () => {
     const handleSubmit = async () => {
          await new Promise(res => setTimeout(res, 2000));
          console.log("Submitting")
     }
     const CustomerForm = () => {
          const {pending} = useFormStatus();
          console.log(pending)
          return <>
               <input type="text" placeholder="Enter Name" /> <br /><br />
               <input type="text" placeholder="Enter Password" /> <br /><br />
               <button disabled={pending}>{pending?"Submitting...": "Submit"}</button>
          </>
     }
     return <>
          <h1>UseForm Status</h1>
          <form action={handleSubmit}>
            <CustomerForm/>
          </form>
     </>
}

export default UseFormStatus;