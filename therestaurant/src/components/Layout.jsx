import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';
import { Login } from './Login';


export const Layout = () => {
   

    return (<>
    <header>
        <Navigation/>
        <Login/> 
    </header>
    <main> 
        <Blockchain/>
        <Outlet/>
    </main>
    <footer >

    </footer>
    </>)
}