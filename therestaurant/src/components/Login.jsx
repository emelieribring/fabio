//--------------------------------------------- validation in green for now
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
    // const [errors, setErrors] = useState({
    //     username: [],
    //     password: [],
    // });
    
    const handleChange = (e) => {

        setUser({...user, [e.target.name]:e.target.value});

        // validate(e.target.name, e.target.value);
    }
   
    // const validate = (property, value) =>{

    //     let usernameErrors =[];

    //     if(property === "username"){
    //         if(value === ""){
    //             usernameErrors.push("Du måste lägga till ett värde");
    //         }
    //         if(value.length < 3){
    //             usernameErrors.push("Du måste lägga till flera bokstäver");
    //         }
    //         setErrors({...errors, username: usernameErrors});
    //     }
    //     if(usernameErrors.length===0){
    //         return true;
    //     }   
    //     else{
    //         return false;
    //     }
    //  }
    
    return (
        <LoginForm noValidate>
            
           <label>Username: </label><input type="text" value={Admins.username} onChange={handleChange} name="username" className="userInput"></input><br></br>
           
           <label>Password: </label><input type="text" value={Admins.password} onChange={handleChange} name="password" className="passwInput"></input><br></br>
           
           {/*    className={errors.username.length>0 ? "hasError" : ""} {errors.password.length > 0 ? <p> {errors.username[0]}</p> : <></>}*/}
           <LoginBtn user={user}/>

        </LoginForm>
        )
    
}