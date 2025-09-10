import React from "react";
import Testimonials from '../components/Testimonials';
import '../styles/Home.css';

function Home(){
    return(
        <div className="home">
            <h2>Welcome to Little Lemon Restaurant</h2>
            <p>Enjoy fresh, healthy, nutritious and delicious dishes made by our special chefs!</p>

            <img src="/images/logo-table.png" alt="Restaurant" className="home-img" />
            <Testimonials />
        </div>
    );
}

export default Home;