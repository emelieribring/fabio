import React from 'react';
import styled from 'styled-components';
import { Login } from './Login';
import './HomePage.css';
import { NavLink } from "react-router-dom"
import { useState } from 'react';

const StyledFabio = styled.h1`
 font-size: 100px;
 position: absolute;
 align-self: center;
 top: 100px;
 font-family: Higuen;
`;

const StyledWelcome = styled.p`
 font-size: 20px;
 position: relative;
 top: 10px;
 left: 50px;
 font-family: Kiona;
`;

const StyledRestaurant = styled.p`
 font-size: 20px;
 position: relative;
 top: -40px;
 left: 50px;
 font-family: Kiona;
`;

const StyledAdminBtn = styled.button`
    font-size: 20px;
    position: relative;
    font-family: Kiona;
    background: none;
    padding: 10px;
    width: 100px;
    height: 50px;
    top: 10px;
    left: 10px;
    color: #fff;
    border: 1px solid #fff;
    cursor: pointer;
`;

const StyledMenuBtn = styled.button`
    font-size: 20px;
    position: absolute;
    font-family: Kiona;
    background: none;
    padding: 10px;
    width: 200px;
    height: 50px;
    align-self: center;
    top: 400px;
    color: #fff;
    border: 1px solid #fff;
    cursor: pointer;
`;



export const HomePage = () => {

    const [showLogin, setShowLogin] = useState(false);

    const handleAdminBtn = () => {
        setShowLogin(true);
    }
    
    return(
        <>
        <div className='background'>
        {!showLogin && (<StyledAdminBtn onClick={handleAdminBtn}>Admin</StyledAdminBtn>)}  
        {showLogin && <Login></Login>}
        <StyledFabio>
            <StyledWelcome>
                WELCOME TO
            </StyledWelcome>   
                FABIO
            <StyledRestaurant>   
                RESTAURANT
            </StyledRestaurant>   
        </StyledFabio>
        <StyledMenuBtn>
            <NavLink to={"/menu"}>Menu</NavLink>
        </StyledMenuBtn>  
        </div>
        </>
    );
};

export default HomePage;