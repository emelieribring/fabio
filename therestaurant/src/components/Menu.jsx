import styled from "styled-components";
import './menu.css';


const StyledMenuSide = styled.div`
    width: 100vw;
    height: 400vh;
    background: linear-gradient(120deg ,  #B2B7AF, #D7C9A7 );
    display: flex;
    flex-direction: column;

        @keyframes fade-background {
    0% {
        opacity: 1;
    }
    50% {
        opacity: 0.7;
    }
    100% {
        opacity: 1;
    }
    }

    @media only screen and (min-width: 768px) {
        height: 400vh;
    }
`;

const MenuFont = styled.h1`
    color: #fff;
    font-size: 120px;
    position: absolute;
    align-self: center;
    top: -10px;
    font-family: Higuen;

    @media only screen and (min-width: 768px) {
        font-size: 120px;
        top: -30px;
    }
`;

const StyledAppetizers = styled.div`
    width: 400px;
    height: 750px;
    background-color: none;
    position: relative;
    left: 5%;
    top: 10%;
    border-right: 2px solid #fff;
    border-top: 1px solid #fff;
    display: flex;
    align-self: right;

    @media only screen and (min-width: 768px) {
        left:50%;
        width: 500px;
        height: 600px;
    }

`;

const StyledMainCourse = styled.div`
    width: 400px;
    height: 750px;
    background-color: none;
    position: relative;
    left: 5%;
    top: 10%;
    border-left: 2px solid #fff;
    border-top: 1px solid #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);


    @media only screen and (min-width: 768px) {
        width: 500px;
    }
`;

const StyledDessert = styled.div`
    width: 400px;
    height: 600px;
    background-color: none;
    position: relative;
    left: 5%;
    top: 12%;
    border-right: 2px solid #fff;
    border-top: 1px solid #fff;
    display: flex;
    flex-direction: column;
    justify-content: center;

    @media only screen and (min-width: 768px) {
        left:50%;
        width: 500px;
    }
`;

const StyledMenuText = styled.h1`
    font-family: Kiona;
    font-size: 40px; 
    position: absolute;
    color: #fff;
    top: -80px;
`;

const StyledUlList = styled.ul `
    color: #fff;
    position: relative;
    font-family: Kiona;

    li{
        margin: 50px;
        text-shadow: none;
    }

`;



export const Menu = () => {


    return (
    <StyledMenuSide>

        <MenuFont>MENU</MenuFont>
        <div className="imgDivAppetizers"></div>
        <StyledAppetizers>
            <StyledMenuText>Appetizers</StyledMenuText>
            <StyledUlList>
                <li><span>Bruschetta</span><br/>Toasted bread rubbed with garlic and topped with chopped tomatoes, basil, and olive oil.</li>
                <li><span>Caprese salad</span><br/>Sliced tomato and mozzarella cheese, topped with basil, olive oil, and balsamic vinegar.</li>
                <li><span>Carpaccio</span><br/>Thinly sliced raw beef served with arugula, parmesan cheese, and olive oil.</li>
                <li><span>Mozzarella in Carrozza</span><br/>Fried mozzarella cheese sandwiched between two slices of bread.</li>
            </StyledUlList>
        </StyledAppetizers>

        <StyledMainCourse>
            <StyledMenuText>Main Course</StyledMenuText>
            <StyledUlList>
                <li><span>Spaghetti Carbonara</span><br/>Pasta with a sauce made of eggs, parmesan cheese, guanciale (Italian bacon), and black pepper.</li>
                <li><span>Risotto alla Milanese</span><br/>Risotto with saffron and parmesan cheese.</li>
                <li><span>Saltimbocca alla Romana</span><br/>Veal cutlets with ham and sage, served with sautéed potatoes and vegetables.</li>
                <li><span>Lasagne</span><br/>Layers of pasta, tomato sauce, ground meat, and béchamel sauce, baked to perfection.</li>
                <li><span>Gnocchi</span><br/>Small dumplings made from potato or semolina flour, served with various sauces such as tomato, pesto, or gorgonzola.</li>
            </StyledUlList>
        </StyledMainCourse>
        <div className="imgDivMain"></div>
        <StyledDessert>
        <StyledMenuText>Dessert</StyledMenuText>
            <StyledUlList>
                <li><span>Tiramisu</span><br/>A dessert with cookies dipped in espresso and liquor, layers of mascarpone cream, and cocoa.</li>
                <li><span>Panna cotta</span><br/>A soft, creamy dessert made of cream, sugar, and vanilla, served with fresh berries or a fruit sauce.</li>
                <li><span>Gelato</span><br/>Italian ice cream in various flavors such as pistachio, chocolate, and strawberry.</li>
            </StyledUlList>
        </StyledDessert>
        <div className="imgDivDessert"></div>
    </StyledMenuSide>
    )
}