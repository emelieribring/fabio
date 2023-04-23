import styled from "styled-components";
import './menu.css';


const StyledMenuSide = styled.div`
    width: 100vw;
    height: 400vh;
    background-color: #ddba95;
    display: flex;
    flex-direction: column;
`;

const MenuFont = styled.h1`
    color: #fff;
    font-size: 90px;
    position: absolute;
    align-self: center;
    top: 40px;
    font-family: Higuen;
`;

const StyledAppetizers = styled.div`
    width: 400px;
    height: 900px;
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
    height: 600px;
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
    font-size: 40px; 
    position: absolute;
    color: #fff;
    top: -50px;
`;

const StyledUlList = styled.ul `
    color: #fff;
    position: relative;

    li{
        margin: 50px;
    }

`;



export const Menu = () => {


    return (
    <StyledMenuSide>

        <MenuFont>MENU</MenuFont>
        <div className="imgDiv"></div>
        <StyledAppetizers>
            <StyledMenuText>Appetizers</StyledMenuText>
            <StyledUlList>
                <li>Bruschetta: Toasted bread rubbed with garlic and topped with chopped tomatoes, basil, and olive oil.</li>
                <li>Caprese salad: Sliced tomato and mozzarella cheese, topped with basil, olive oil, and balsamic vinegar.</li>
                <li>Carpaccio: Thinly sliced raw beef served with arugula, parmesan cheese, and olive oil.</li>
                <li>Mozzarella in Carrozza: Fried mozzarella cheese sandwiched between two slices of bread.</li>
            </StyledUlList>
        </StyledAppetizers>

        <StyledMainCourse>
            <StyledMenuText>Main Course</StyledMenuText>
            <StyledUlList>
                <li>Spaghetti Carbonara: Pasta with a sauce made of eggs, parmesan cheese, guanciale (Italian bacon), and black pepper.</li>
                <li>Risotto alla Milanese: Risotto with saffron and parmesan cheese.</li>
                <li>Saltimbocca alla Romana: Veal cutlets with ham and sage, served with sautéed potatoes and vegetables.</li>
                <li>Lasagne: Layers of pasta, tomato sauce, ground meat, and béchamel sauce, baked to perfection.</li>
                <li>Gnocchi: Small dumplings made from potato or semolina flour, served with various sauces such as tomato, pesto, or gorgonzola.</li>
            </StyledUlList>
        </StyledMainCourse>

        <StyledDessert>
        <StyledMenuText>Dessert</StyledMenuText>
            <StyledUlList>
                <li>Tiramisu: A dessert with cookies dipped in espresso and liquor, layers of mascarpone cream, and cocoa.</li>
                <li>Panna cotta: A soft, creamy dessert made of cream, sugar, and vanilla, served with fresh berries or a fruit sauce.</li>
                <li>Gelato: Italian ice cream in various flavors such as pistachio, chocolate, and strawberry.</li>
            </StyledUlList>
        </StyledDessert>

    </StyledMenuSide>
    )
}