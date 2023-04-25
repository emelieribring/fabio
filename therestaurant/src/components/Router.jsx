import { createBrowserRouter } from "react-router-dom";
import { Contact } from "./Contact";
import { Layout } from "./Layout";
import { Menu } from "./Menu";
import { Login } from "./Login";
import App from "../App";
import { AdminPanel } from "./AdminPanel";
import { BookingCustomer } from "./BookingCustomer";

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
                path:"/bookingcustomer", //http://localhost:3000/bookingcustomer
                element: <BookingCustomer/>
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