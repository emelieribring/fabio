import { createBrowserRouter } from "react-router-dom";
import { Contact } from "./Contact";
import { Layout } from "./Layout";
import { Menu } from "./Menu";
import { Login } from "./Login";
import App from "../App";
import { Booking } from "./Booking";
import { AdminPanel } from "./AdminPanel";

export const router = createBrowserRouter([
    {
        path:"/", //http://localhost:3000/
        element: <Layout/>,
        children:
        [ 
            {
                path:"/", 
                element: <App/>,
                index: true,
            },
            {
                path:"/booking", //http://localhost:3000/booking
                element: <Booking/>
            },
            {
                path:"/menu", //http://localhost:3000/menu
                element: <Menu/>
            },
            {
                path:"/contact", //http://localhost:3000/contact
                element: <Contact/>
            },
            {
                path:"/login", //http://localhost:3000/admin
                element: <Login/>
            },
            {
                path:"/admin", //http://localhost:3000/admin
                element: <AdminPanel/>
            },
        ],
    },
   
]);