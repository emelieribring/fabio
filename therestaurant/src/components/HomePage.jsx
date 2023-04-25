import React from 'react';
import styled from 'styled-components';
import { Login } from './Login';
import './HomePage.css';
import { NavLink } from "react-router-dom"
import { useState } from 'react';

const StyledFabio = styled.h1`
 font-size: 130px;
 position: absolute;
 align-self: center;
 top: 100px;
 color:#000;
 font-family: Higuen;
`;

const StyledWelcome = styled.p`
 font-size: 20px;
 position: relative;
 align-self: center;
 margin-left: 110px;
 font-family: Kiona;
 color:#000;
`;

const StyledRestaurant = styled.p`
 font-size: 20px;
 position: relative;
 align-self: center;
 margin-left: 110px;
 top: -40px;
 font-family: Kiona;
 color:#000;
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
    top: 450px;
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
        <div className='logo' src="logo.png" alt="" />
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