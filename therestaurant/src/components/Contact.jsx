import styled from "styled-components";
import './Contact.css';

const StyledContactFont = styled.h1`
    font-size: 60px;
    color: #fff;
    font-family: Kiona;
    position: relative;
    align-self: center;

    @media only screen and (min-width: 768px) {
        font-size: 100px;
    }
`;

const StyledFormDiv = styled.form`
    position: relative;
    width: 400px;
    height: 370px;
    display: flex;
    flex-direction: column;
    border-top: 1px solid #fff;
    border-left: 2px solid #fff;
    padding: 5px;

    @media only screen and (min-width: 768px) {
        width: 570px;
        height: 370px;
        top: -50px;
    }
`;

const StyledEmailInput = styled.input.attrs({ type: "email" })`
    width: 350px;
    padding: 10px;
    font-size: 16px;
    border-radius: 5px;
    border: 1px solid gray;
    margin: 5px;

  @media only screen and (min-width: 768px) {
        width: 525px;
    }
`;

const StyledNameInput = styled.input.attrs({ type: "email" })`
  width: 40%;
 padding: 10px;
 font-size: 16px;
 border-radius: 5px;
 border: 1px solid gray;
 margin: 5px;

  @media only screen and (min-width: 768px) {
        width: 245px;
    }
`;

const StyledMessageInput = styled.input.attrs({ type: "email" })`
    width: 350px;
    height: 100%;
    padding: 10px;
    font-size: 16px;
    border-radius: 5px;
    border: 1px solid gray;
    margin: 5px;

  @media only screen and (min-width: 768px) {
        width: 525px;
    }
`;

const SendBtn = styled.button`
    width: 375px;
   height: 40px;
   position: relative;
   left: 1%;
   padding: 10px;
   font-size: 16px;
   border-radius: 5px;
   border: 1px solid gray;
   font-family: Kiona;

    @media only screen and (min-width: 768px) {
        width: 549px;
    }
`;

const FooterContact = styled.div`
   width: 100vw;
   height: 30vh;
   background-color: #000;
   position: absolute;
   bottom: -100vh;
   opacity: 60%;
   display: flex;  
   justify-content: space-between;
`;


const FooterFont = styled.p`
   color: #fff;
   font-size: 15px;
   margin: 40px;
   font-family: Kiona;

    @media only screen and (min-width: 768px) {
        font-size: 20px;
    }
`;

export const Contact = () => {
    return (
        <div className="backgroundContact">
            <div className="headerContact">
                <div id="PicOne" className='restaurantPhoto'></div>
                <div id="PicTwo" className='restaurantPhoto'></div>
                <div id="PicThree" className='restaurantPhoto'></div>
            </div>
            <StyledContactFont>CONTACT</StyledContactFont>
            <div className="contactForm">
                <StyledFormDiv>
                    <div className="NamePhone">
                        <StyledNameInput type="text" placeholder="Name" />
                        <StyledNameInput type="text" placeholder="Phone" />
                    </div>
                    <div  className="Email"> 
                        <StyledEmailInput type="text" placeholder="Email"/>
                        <StyledMessageInput type="text" placeholder="Message"/>
                        <SendBtn>Send</SendBtn>
                    </div>   
                </StyledFormDiv>
            </div> 
            <FooterContact>
                <FooterFont>Open hours<br/>Monday - Thursday 16:00 - 00:00 <br/> Friday - Sunday 12 - 00.00</FooterFont>
                <FooterFont>Contact<br/>Email: fabio@gmail.com <br/> Phone: 070 334 45 45</FooterFont>
            </FooterContact>
        </div>
    )
}