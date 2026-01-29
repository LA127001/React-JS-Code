const Wrapper= ({children,color = 'orange'}) =>{
 return<>
    <div style={{color:color, border: "5px solid orange", width: "300px", margin:"10px"}}>
       {children}
    </div>
 </>
}
export default Wrapper;