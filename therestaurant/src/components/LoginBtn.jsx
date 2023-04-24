import { useNavigate } from "react-router";
import { useState } from "react";
import Admin from "../Admin.json";

export const LoginBtn = (user) => {

    const [inlog, setInlog] = useState(true);
    const navigate = useNavigate();
      
    function handleClick(e){
      e.preventDefault();
        if(user.user.username===Admin.Admins[0].username && user.user.password===Admin.Admins[0].password){
            navigate("/admin");
        }
        else{
          setInlog(false)
        }
    }
    
    return (<>
      <button onClick={handleClick} className="loginBtn">
        Login
      </button> {!inlog && <p>Wrong credentials please try again</p>}
      </>
      )

}