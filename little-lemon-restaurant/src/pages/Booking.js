import React, { useState, useEffect } from "react";
import BookingForm from '../forms/BookingForm';
import {fetchAPI} from '../api';
import '../styles/Booking.css';

function Booking(){
    const [availableTimes, setAvailableTimes] = useState([]);

    const initializeTimes = () => {
        const today = new Date();
        const times = fetchAPI(today);
        setAvailableTimes(times);
    };

    const updateTimes = (date) => {
        const times = fetchAPI(new Date(date));
        setAvailableTimes(times);
    };

    useEffect(() => {
        initializeTimes();
    }, []);

    return(
        <div className="booking">
            <h2>Reserve your table</h2>
            <BookingForm availableTimes={availableTimes} updateTimes={updateTimes} />
        </div>
    );
}

export default Booking;