function Button ({text,color}){
return (
   <button style={{
    backgroundColor : color,
    color:"black",
    padding:"10px 20px",
    border:"none",
    cursor: "pointer",
    margin:"5px",
    borderRadius:"5px",
   }}

   >{text}</button> 
)
}
export default Button
