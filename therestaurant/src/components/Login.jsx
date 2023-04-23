import { useState } from "react";
import Admins from "../Admin.json";
import { LoginBtn } from "./LoginBtn";
import styled from 'styled-components';
import './Login.css'

const LoginForm = styled.form`
    background-color: #ffffff5a;
    width: 275px;
    height: 80px;
    padding: 2%;
`;

export const Login = () => {
   
    const [user, setUser] = useState("", "");
    const [errors, setErrors] = useState({
        username: [],
        password: [],
    });
    
    const handleChange = (e) => {
        
        setUser({...user, [e.target.name]:e.target.value});

        validate(e.target.name, e.target.value);
    }
   
    const validate = (property, value) =>{

        let usernameErrors =[];

        if(property === "username"){
            if(value === ""){
                usernameErrors.push("Please enter a value");
            }
            if(value.length < 3){
                usernameErrors.push("Please add value");
            }
            setErrors({...errors, username: usernameErrors});
        }
      
        let passwordErrors =[];

        if(property === "password"){
            if(value === ""){
                passwordErrors.push("Please enter a value");
            }
            if(value.length < 3){
                passwordErrors.push("Please add value");
            }
            setErrors({...errors, password: passwordErrors});
        }
        
     }
    
    return (
        <LoginForm noValidate>
               
           <label>Username: </label><input type="text" value={Admins.username} onChange={handleChange} name="username" placeholder="Username.." id="userInput" className={errors.username.length > 0 ? "hasError" : ""}/><br></br>
           {errors.username.length > 0 ? <p className="hasErrorText"> {errors.username[0]}</p> : <></>}
           <label>Password: </label><input type="password" value={Admins.password} onChange={handleChange} name="password" placeholder="Password.." id="passwInput" className={errors.password.length > 0 ? "hasError" : "" }/><br></br>
           {errors.password.length > 0 ? <p className="hasErrorText"> {errors.password[0]}</p> : <></>}
           <LoginBtn user={user}/>

        </LoginForm>
        )
    
}