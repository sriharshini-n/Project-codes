import React, {useState} from "react";
import '../styles/BookingForm.css';
import {submitAPI} from '../api';

function BookingForm({availableTimes, updateTimes}) {
    const [formData, setFormData] = 
    useState({
        date: "",
        time: "",
        guests: 1,
        occasion: "Birthday",
    });

    const handleChange = (e) =>{
        const {name, value} = e.target;
        setFormData({...formData, [name]: value});

        if(name === "date"){
            updateTimes(value);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = submitAPI(formData);

        if(success) {
            alert("Booking Confirmed");
        }
        else{
            alert("Booking Failed");
        }
    };

    return(
        <form onSubmit={handleSubmit} className="booking-form">

            <label>Date:</label>
            <input type="date" name="date" value={formData.date} onChange={handleChange} required />

            <label>Time:</label>
            <select name="time" value={formData.time} onChange={handleChange} required >
            <option value="">Select Time</option>
            {availableTimes.map((time, index) => (
                <option key={index} value={time}>{time}</option>
                ))}
            </select>

            <label>Guests:</label>
            <input type="number" name="guests" min="1" max="10" value={formData.guests} onChange={handleChange} />

            <label>Occasion:</label>
            <select name="occasion" value={formData.occasion} onChange={handleChange}>
                <option>Birthday</option>
                <option>Anniversary</option>
                <option>Other</option>
            </select>

            <button type="submit">Book Table</button>
        </form>
    );
}

export default BookingForm;