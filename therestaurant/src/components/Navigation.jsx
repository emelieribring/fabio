import './Navigation.css'
import { NavLink } from "react-router-dom"

export const Navigation = ({ setIsOpen }) => {

    return (<>
        <nav>
            <ul>
                <li><NavLink to={"/"} onClick={() => setIsOpen(false)}>Home</NavLink></li>
                <li><NavLink to={"/bookingcustomer"} onClick={() => setIsOpen(false)}>Booking</NavLink></li>
                <li><NavLink to={"/menu"} onClick={() => setIsOpen(false)}>Menu</NavLink></li>
                <li><NavLink to={"/contact"} onClick={() => setIsOpen(false)}>Contact</NavLink></li>
            </ul>
        </nav>     
        </>
    )
}