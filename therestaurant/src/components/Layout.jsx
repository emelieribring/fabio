import { Outlet } from 'react-router-dom';
import Blockchain from './Blockchain';
import { Navigation } from './Navigation';


export const Layout = () => {
   

    return (<>
    <header>
        <Navigation/>
    </header>
    <main> 
        <Blockchain/>
        <Outlet/>
    </main>
    <footer >

    </footer>
    </>)
}