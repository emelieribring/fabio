import React from 'react';
import styled from 'styled-components';
import HamburgMenu from './HamburgerMenu';
import { Login } from './Login';
import './HomePage.css';


const StyledFabio = styled.h1`
 font-size: 50px;
 position: relative;
 left: 500px;
 font-family: Higuen;
`;

const StyledWelcome = styled.p`
 font-size: 20px;
 position: relative;
 top: 60px;
 left: 50px;
 font-family: Kiona;
`;

const StyledRestaurant = styled.p`
 font-size: 20px;
 position: relative;
 top: -90px;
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
`;

export const HomePage = () => {
    
    return(
        <>
        <div className='background'>
        <HamburgMenu></HamburgMenu>
        <Login></Login>
        <StyledFabio>
            <StyledWelcome>
            <p>WELCOME TO</p>
            </StyledWelcome>   
            <h1>FABIO</h1>
            <StyledRestaurant>   
            <p>RESTAURANT</p>
            </StyledRestaurant>   
        </StyledFabio>  
        <StyledMenuBtn>Menu</StyledMenuBtn>  
        </div>
        </>
    );
};

export default HomePage;