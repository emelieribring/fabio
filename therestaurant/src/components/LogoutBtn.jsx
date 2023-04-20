import { useNavigate } from "react-router";


export const LogoutBtn = () => {
 
    const navigate = useNavigate();
      
    function handleClick() {
        navigate("/");
    }
  
    return (
      <button onClick={handleClick}>
        Logout
      </button>)

}