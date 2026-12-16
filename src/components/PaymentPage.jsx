
import React, { useEffect, useState } from "react";
import TourBookingSummery from './TourBookingSummery';
import { FaStripeS } from "react-icons/fa";
import { IoMdCheckboxOutline } from "react-icons/io";
import {
  FaCreditCard,
  FaCcMastercard,
  FaLocationDot
} from "react-icons/fa6";
import { GrVisa } from "react-icons/gr";
import './Home.css';
import { Link, useNavigate } from "react-router-dom";
import hotels from './Data/Hotel.json';

function PaymentPage() {

  const [cartItems, setCartItems] = useState([]);
  const [checkInDate, setCheckInDate] = useState("2026-02-25");
  const [checkOutDate, setCheckOutDate] = useState("2026-02-28");
  const [showCheckout, setShowCheckout] = useState(false);

  const [adults, setAdults] = useState(0);
  const [children, setChildren] = useState(0);
  const [dinner, setDinner] = useState(500);
  const [tourGuide, setTourGuide] = useState(500);

  const navigate = useNavigate();

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCartItems(storedCart);
  }, []);

  const calculateSubtotal = () => {
    return cartItems.reduce(
      (total, item) => total + (parseFloat(item.price) || 0),
      0
    );
  };

  const subtotal = calculateSubtotal();

  const extraServices =
    (Number(dinner) || 0) +
    (Number(tourGuide) || 0);

   const vat = (subtotal + extraServices) * 0.05;

   const grandTotal = subtotal + extraServices + vat;

   const handlePaymentSubmit = (e) => {
  e.preventDefault();

  const selectedHotel = cartItems.find(
    (item) => item.type === "hotel"
     );

   const country = selectedHotel?.location || "Unknown";

  const bookingInfo = {
    checkInDate,
    checkOutDate,
    date: checkInDate,
    location: country,

    adults: Number(adults) || 0,
    children: Number(children) || 0,
    dinner: Number(dinner) || 0,
    tourGuide: Number(tourGuide) || 0,

    subtotal: Number(subtotal.toFixed(2)),
    tax: Number(vat.toFixed(2)),
    total: Number(grandTotal.toFixed(2)),
  };

  localStorage.setItem(
    "bookingStepDate",
    JSON.stringify(bookingInfo)
  );

  navigate("/tourBookingSummery", {
    state: bookingInfo,
  });
  };
   

  return (
    <>
      <div className="checkout-wrapper bg-dark text-white py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-light">Place Your Order</h2>
            <div className="d-flex justify-content-center gap-2 steps">
              <span className="step completed">1</span>
              <span className="step completed">2</span>
              <span className="step current">3</span>
              <span className="step">✓</span>
            </div>
          </div>
          <div className="row g-4">
            <div className="col-lg-8 col-md-12">
              <div className="p-4 rounded shadow bg-section-light">
                <h5 className="text-white mb-4">Cart Payment</h5>
                <div className="row g-3">
                  <div className="col-md-12">
                    Name On Card
                    <input type="text" className="form-control dark-input mb-3" placeholder="Mr.Alexa"/></div>
                  <div className="col-md-12">
                    Card Number
                    <input type="tel" className="mb-3 form-control dark-input" placeholder="1234 5678 9012 3456" /></div>
                  <div className="col-md-6">
                    Expiration Date
                    <input type="tel" className="form-control dark-input" placeholder="MM/YY"/>
                  </div>
                  <div className="col-md-6">
                    CCV<input type="text" className="form-control dark-input" placeholder="123"/>
                  </div>
                </div>
                <div className="mb-3 form-field">
                  <input type="checkbox" id="exampleCheck1" className="me-2 check"/>
                  <label htmlFor="exampleCheck1">I agree to the Team and Privacy Policy</label>
                </div>
                <button onClick={handlePaymentSubmit} type="submit" className="btn next-btn w-20 fw-bold">Payment Now</button>
                <h5 className="text-white ms-2 mt-4">Online Payment</h5>
                <div className="d-flex">
                  <i className="input-group text-danger"><FaCreditCard /><span className="ms-2 text-white">PayPal</span></i>
                  <i className="input-group text-warning"><FaCcMastercard /><span className="ms-2 text-white">MasterCard</span></i>
                  <i className="input-group text-info"><FaStripeS /><span className="ms-2 text-white">Stripe</span></i>
                  <i className="input-group text-primary"><GrVisa /><span className="ms-2 text-white">Visa</span></i>
                </div>
                <div className="mb-3 form-field">
                  <input type="checkbox" id="exampleCheck2" className="me-2 check"/>
                  <label htmlFor="exampleCheck2"> I agree to the Team and Privacy Policy</label>
                </div>
                <button onClick={handlePaymentSubmit} type="submit" className="btn next-btn w-20 fw-bold">Payment Now</button>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="p-3 border border-secondary bg-dark text-light rounded">
                <h5>Total<span className="float-end text-success">${subtotal.toFixed(2)}</span>
                </h5>
                <p className="fw-bold mt-3">Select Travel Date</p>
                <input type="date" value={checkInDate} onChange={(e) => setCheckInDate(e.target.value)} min={checkInDate} className="form-control mb-3"/>
                <p><i className="ri-map-pin-line me-2 text-warning"><FaLocationDot /></i>Selected Destination </p>
                <div className="pt-2 mt-2">
                  <p>Sub Total<span className="float-end"> ${subtotal.toFixed(2)}</span></p>
                  <p>Adults<span className="float-end">
                      <input type="number" min="1" value={adults}
                        onChange={(e) => setAdults(e.target.value)} style={{ width: "60px" }} className="form-control form-control-sm text-center"/></span></p>
                     <p> Children<span className="float-end">
                      <input type="number" min="0" value={children}
                        onChange={(e) => setChildren(e.target.value)} style={{ width: "60px" }} className="form-control form-control-sm text-center"/></span></p>
                     <p>Tour Guide<span className="float-end">
                      <input type="number" min="0" value={tourGuide} onChange={(e) => setTourGuide(e.target.value)}
                        style={{ width: "60px" }} className="form-control form-control-sm text-center"/></span> </p>
                     <p>Dinner<span className="float-end">
                      <input type="number" min="100" value={dinner} onChange={(e) => setDinner(Math.max(100, Number(e.target.value) || 100))} 
                        style={{ width: "60px" }} className="form-control form-control-sm text-center" /></span></p>
                  <p>VAT Tax<span className="float-end">${vat.toFixed(2)}</span></p>
                  <hr />
                  <h6>Total<span className="float-end">${grandTotal.toFixed(2)}</span></h6>
                  <button className="btn next-btn w-100 fw-bold mt-3" disabled={cartItems.length === 0} onClick={handlePaymentSubmit}>Continue & Next</button>
                  <div className="text-white text-center small mt-3">
                    <i className="ri-checkbox-circle-line text-success me-1"><IoMdCheckboxOutline /></i>
                    Free Cancellation
                    <br />
                    <small>Up To 24Hours In Advance</small>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </>
  );
}

export default PaymentPage;
//<Link to={`/tours-details/${hotel.id}`}>