import { Outlet } from 'react-router-dom';
import './Layout.css';
import HamburgMenu from './HamburgerMenu';

export const Layout = () => {
   

    return (<>
    <header>
        <HamburgMenu></HamburgMenu>
    </header>
    <main> 
        <Outlet/>
    </main>
    <footer>

    </footer>
    </>)
}