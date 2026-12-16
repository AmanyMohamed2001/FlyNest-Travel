import React, { useEffect, useState } from "react";
import PaymentPage from './PaymentPage';
import { FaCalendarAlt, FaMap  } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import './Home.css';
import { Link, useNavigate } from "react-router-dom";

function ConfirmYourBooking() {
  const [cartItems, setCartItems] = useState([]);
  const [checkInDate, setCheckInDate] = useState("2026-02-25");
  const [checkOutDate, setCheckOutDate] = useState("2026-02-28");
  const navigate  = useNavigate();
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  },[]);
  const calculateSubtotal = () => {
    return cartItems.reduce(
      (total, item) => total + (parseFloat(item.price) || 0),
      0
    );
  };
  const calculateTax = (subtotal) => subtotal * 0.05;
  const calculateTotal = () => {
    const subtotal = calculateSubtotal();
    return subtotal + calculateTax(subtotal);
  };
  const handleContinue = () => {
    const bookingInfo = {
      checkInDate,
      checkOutDate,
      subtotal: calculateSubtotal().toFixed(2),
      tax: calculateTax(calculateSubtotal()).toFixed(2),
      total: calculateTotal().toFixed(2),
    };
    localStorage.setItem("bookingStepDate", JSON.stringify(bookingInfo));
    navigate('/PaymentPage');
  };
  return (<>
  <div className="checkout-wrapper bg-dark text-white py-5">
    <div className="container">
      <div className="text-center mb-5">
        <h2 className="fw-bold text-light">Confirm Your Booking</h2>
        <p className="text-white">Home → Cart → Checkout</p>
        <div className="d-flex justify-content-center gap-2 steps">
          <span className="step completed">1</span>
          <span className="step completed">2</span>
          <span className="step current">3</span>
          <span className="step">✓</span>
        </div>
      </div>
      <div className="row g-4">
        <div className=" col-lg-8 col-md-12">
          <div className="p-4 rounded shadow bg-section-light">
            <h5 className="text-warning mb-4">Personal Details</h5>
            <div className="row g-3">
              <div className="col-md-6"><input type="text" className="form-control dark-input" placeholder="Full Name" /></div>
              <div className="col-md-6"><input type="email" className="form-control dark-input" placeholder="Email Address" /></div>
              <div className="col-md-6"><input type="tel" className="form-control dark-input" placeholder="Phone Number" /></div>
              <div className="col-md-6"><input type="tel" className="form-control dark-input" placeholder="Alternate Number" /></div>
              <div className="col-md-6"><input type="text" className="form-control dark-input" placeholder="Country" /></div>
              <div className="col-md-6"><input type="text" className="form-control dark-input" placeholder="City" /></div>
              <div className="col-md-6"><input type="text" className="form-control dark-input" placeholder="State" /></div>
              <div className="col-md-6"><input type="text" className="form-control dark-input" placeholder="Zip Code" /></div>
              <div className="col-12"><textarea rows="3" placeholder="Additional Notes (Optiona;)" className="form-control dark-input"></textarea></div>
            </div>
          </div>
        </div>
     <div className="col-lg-4">
              <div className="p-4 rounded shadow-sm bg-section-light">
                <h5 className="text-white d-flex justify-content-between mb-4">Booking Summary</h5>
                <div className="mb-3">
                  <label htmlFor="" className="form-label text-white">Check-In</label>
                  <div className="input-group">
                    <i className="ri-calendar-line input-group text bg-dark border-0 text-warning"><FaCalendarAlt /></i>
                    <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} className="form-control dark-input" />
                  </div>
                </div>
                <div className="mb-3">
                  <label htmlFor="" className="form-label text-white">Check-Out</label>
                  <div className="input-group">
                    <i className="ri-calendar-line input-group text bg-dark border-0 text-warning"><FaCalendarAlt /></i>
                    <input type="date" value={checkOutDate} onChange={(e) => setCheckOutDate(e.target.value)} className="form-control dark-input" />
                  </div>
                </div>
                <p className="mb-3 text-light"><i className="ri-map-pin-line text-warning me-2"><FaMap /></i>Destination: Bangkok, Thailand</p>
                <div className="p-3 bg-dark rounded mb-3 border border-secondary text-white">
                  <p>Sub Total <span className="float-end">${calculateSubtotal().toFixed(2)}</span></p>
                  <p>VAT (5%) <span className="float-end">${calculateTax(calculateSubtotal()).toFixed(2)}</span></p>
                  <hr className="border-secondary" />
                  <p className="fw-bold fs-5">Total <span className="float-end text-warning">${calculateTotal().toFixed(2)}</span></p>
                  </div>  
                  <button type="button" className="btn next-btn w-100 fw-bold" onClick={handleContinue}>Continue & Next</button>
                  <div className="text-white text-center small mt-3">
                    <i className="ri-checkbox-circle-line text-success me-1"><IoMdCheckboxOutline /></i>Free Cancellation<br/>
                    <small>Up To 24Hours In Advance</small>
                    </div>             
              </div>
             </div>
      </div>
    </div>
  </div>
  </>);
}

export default ConfirmYourBooking;