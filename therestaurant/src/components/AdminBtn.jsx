import { useNavigate } from "react-router-dom";

export const AdminBtn =()=>{
    const navigate = useNavigate();
      
    function handleClick(e){
      e.preventDefault();
      navigate("/login");
    }
    
    return (
      <button onClick={handleClick}>Admin</button>)
   
}