import { useNavigate } from "react-router";
import Admin from "../Admin.json";

export const LoginBtn = (user) => {
 
    const navigate = useNavigate();
      
    function handleClick(e){
      e.preventDefault();
        if(user.user.username===Admin.Admins[0].username && user.user.password===Admin.Admins[0].password){
            navigate("/admin");
        }
    }
    
    return (
      <button onClick={handleClick} className="loginBtn">
        Login
      </button>)

}