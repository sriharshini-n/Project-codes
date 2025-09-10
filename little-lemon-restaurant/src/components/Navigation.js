import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navigation.css";

function Navigation(){
    return(
        <nav className="nav">
            <div className="logo">
                <img src="/images/logo.png" alt="Little Lemon" />
            </div>

            <ul>
                <li><Link to="/">Home</Link></li>
                <li> <Link to="/booking">Book a table</Link> </li>
                <li><Link to="/about">About Us</Link></li>
            </ul>
        </nav>
    );
}

export default Navigation;