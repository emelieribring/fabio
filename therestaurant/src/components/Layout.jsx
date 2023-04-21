import { Outlet } from 'react-router-dom';
//import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import './Layout.css';
import { AdminBtn } from './AdminBtn';


export const Layout = () => {
   

    return (<>
    <header>
        <AdminBtn/> 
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