import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import { Login } from './Login';
import './Layout.css';
import HomePage from './HomePage';

export const Layout = () => {
   

    return (<>
    <header>

    </header>
    <main> 
        {/* <Blockchain/> */}
        <Outlet/>
    </main>
    <footer >

    </footer>
    </>)
}