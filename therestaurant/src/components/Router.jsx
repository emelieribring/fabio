import { createBrowserRouter } from "react-router-dom";
import { Contact } from "./Contact";
import { Layout } from "./Layout";
import { Menu } from "./Menu";
import App from "../App";
import { Booking } from "./Booking";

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
        ],
    },
   
]);