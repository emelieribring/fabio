import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import './Layout.css';
import HomePage from './HomePage';
import { AdminBtn } from './AdminBtn';

export const Layout = () => {
   

    return (<>
    <header>
    </header>
    <main> 
        
        <Outlet/>
    </main>
    <footer >

    </footer>
    </>)
}