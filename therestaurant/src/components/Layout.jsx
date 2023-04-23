import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import './Layout.css';
import HomePage from './HomePage';
import { AdminBtn } from './AdminBtn';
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