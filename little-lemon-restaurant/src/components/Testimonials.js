import React from "react";
import '../styles/Testimonials.css';

function Testimonials(){
    return(
        <div className="testimonials">
            <h3>What our customers say</h3>
            <div className="testimonial-card">
                <img src="/images/customer-1.png" alt="customer" />
                <p>"Absolutely the best dining experience"</p>
            </div>

            <div className="testimonial-card">
                <img src="/images/customer-2.png" alt="customer" />
                <p>"Really enjoyed my birthday with Little Lemon"</p>
            </div>

        </div>
    );
}

export default Testimonials;