import React from 'react';
import styled from 'styled-components';
import HamburgMenu from './HamburgerMenu';
import { Login } from './Login';
import './HomePage.css';
import { NavLink } from "react-router-dom"
import { useState } from 'react';

const StyledFabio = styled.h1`
 font-size: 100px;
 position: relative;
 left: 500px;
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

const StyledMenuBtn = styled.button`
    font-size: 20px;
    position: relative;
    font-family: Kiona;
    background: none;
    padding: 10px;
    width: 200px;
    height: 50px;
    top: -40px;
    left: 530px;
    color: #fff;
    border: 1px solid #fff;
    cursor: pointer;
`;

const StyledAdminBtn = styled.button`
    font-size: 20px;
    position: relative;
    font-family: Kiona;
    background: none;
    padding: 10px;
    width: 100px;
    height: 50px;
    color: #fff;
    border: 1px solid #fff;
    cursor: pointer;
    left: 10px;
    top: 10px;
`;


export const HomePage = () => {

    const [showLogin, setShowLogin] = useState(false);

    const handleAdminBtn = () => {
        setShowLogin(true);
    }
    
    return(
        <>
        <div className='background'>
        <HamburgMenu></HamburgMenu>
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