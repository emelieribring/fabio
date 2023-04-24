import React, { useState } from 'react';
import styled from 'styled-components';
import { Navigation } from './Navigation';

const StyledHamburgMenu = styled.div`
  button {
    font-size: 50px;
    background-color: transparent;
    border: none;
    cursor: pointer;
    position: absolute;
    right:20px;
    z-index: 2;
    color: #fff;
  }

const StyledHamburgMenu = styled.div`
button {
  font-size: 50px;
  background-color: transparent;
  border: none;
  cursor: pointer;
  position: absolute;
  right:20px;
  z-index: 2;
}


ul {
  list-style-type: none;
  margin: 0;
  padding: 0;
  width: 100vw;
  height: 100vh;
  background-color: #f1f1f1;
  opacity: 90%;
  overflow: hidden;
  position: absolute;
  left: 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  z-index: 1;
}

li {
  float: left;
}

li a {
  display: block;
  color: #333;
  text-align: center;
  padding: 14px 16px;
  text-decoration: none;
  font-size: 30px;
  width: 100vw;
}

li a:hover {
  background-color: #ddd;
}
`;

function HamburgMenu() {
  const [isOpen, setIsOpen] = useState(false);



  return (
    <StyledHamburgMenu>
    <div>
      <button onClick={() => setIsOpen(!isOpen)}>☰</button>
      {isOpen && (<Navigation></Navigation>)}
    </div>
    </StyledHamburgMenu>
  );
}

export default HamburgMenu;
