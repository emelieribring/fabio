import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import { Login } from './Login';
import './Layout.css';


export const Layout = () => {
   

    return (<>
    <header>
        <Login/> 
        <Navigation/>
    </header>
    <main> 
        {/* <Blockchain/> */}
        <Outlet/>
    </main>
    <footer >

    </footer>
    </>)
}