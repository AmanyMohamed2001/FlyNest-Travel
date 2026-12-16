import React from "react";
import { Link, useLocation } from "react-router-dom";
import { pdf } from "@react-pdf/renderer";
import {saveAs} from "file-saver";
import InvoiceDecument from "./InvoiceDecument";
import { FaPhoneVolume } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import './Home.css';

function TourBookingSummery () {
   const { state } = useLocation();

  const savedBooking = JSON.parse(
  localStorage.getItem("bookingStepDate") || "{}"
   );

  const data = state || savedBooking || {};

  const {
  checkInDate,
  date = checkInDate || "",
  location = 'Country',
  adults = 0,
  children = 0,
  tourGuide = 0,
  dinner = 0,
  tax = 0,
  total = 0,
  subtotal,
  subTotal = subtotal || 0,
  transport = { title: '', cost: 0 },
  restaurant = { title: '', cost: 0 },
  hotel = { title: '', cost: 0 },
  showInvoiceButton = true,
} = data;

const guidePrice = Number(tourGuide) || 0;
const dinnerPrice = Number(dinner) || 0;
const taxPrice = Number(tax) || 0;
const totalPrice = Number(total) || 0;
const subtotalPrice = Number(subTotal) || 0;
    const handleDownloadInvoice = async () => {
        const blob = await pdf(<InvoiceDecument 
            data={{
        date,
        location,
        adults,
        children,
        tourGuide,
        dinner,
        tax,
        subTotal,
        total,
        transport,
        restaurant,
        hotel,  
            }}
        />).toBlob();

        saveAs(blob, "invoice.pdf");
    };

    return(<>
       <div className="bg-dark text-white py-5">
        <div className="container">
            <div className="row gx-5 align-items-start">
                <div className="col-lg-8 mb-4 mb-lg-0">
                    <h2 className="text-warning mb-3">Booking Complete</h2>
                    <p className="text-light mb-4" style={{maxWidth:"600px"}}>Thank you for your booking with<strong> Flynest</strong>! Your trip to <strong>{location}</strong> is confirmed. Below is your booking summary.</p>
                    <div className="bg-dark p-4 rounded shadow-sm">
                        <h5 className="text-white mb-3">Booking Summary</h5>
                        {[
                            ['Tour Place', location],
                            ['Date', date],
                            ['Adults', adults.toString().padStart(2, '0')],
                            ['Children', children.toString().padStart(2, '0')],
                            ['Tour Guide', `$${guidePrice.toFixed(2)}`],
                            ['Dinner', `$${dinnerPrice.toFixed(2)}`],
                            transport?.title && ['Transport',  `${transport.title} - $${Number(transport.cost || 0).toFixed(2)}`],
                            restaurant?.title && ['Restaurant', `${restaurant.title} - $${Number(restaurant.cost || 0).toFixed(2)}`],
                            hotel?.title && ['Hotel', `${hotel.title} - $${Number(hotel.cost || 0).toFixed(2)}`],
                            ['VAT Tax', `$${taxPrice.toFixed(2)}`],
                            ['Sub Total', `$${subtotalPrice.toFixed(2)}`],
                            ['Total', `$${totalPrice.toFixed(2)}`],
                        ].filter(Boolean).map(([label, value]) => (
                            <div key={label}  className="d-flex justify-content-between py-2 border-bottom border-light">
                                <span>{label}</span>
                                <span>{value}</span>
                            </div>
                        ))}
                        <div className="d-flex justify-content-between py-3 border-top mt-3 fs-5 fw-bold">
                            <span><strong>Total</strong></span>
                            <span><strong>${totalPrice.toFixed(2)}</strong></span>
                        </div>
                    </div>
                </div>
               <div className="col-lg-4">
                <div className="bg-dark p-4 rounded shadow-sm text-white border border-secondary">
                    <h5 className="text-white mb-3">Get Your Invoice</h5>
                    <p className="text-light small">Click the button below to generate your invoice with all booking details. You can download or print it for your records.</p>
                    <ul className="list-unstyled small text-light mt-3 mb-4">
                        <li><i className="ri-phone-line me-2 text-primary"><FaPhoneVolume /></i> +1 (123) 456-7890</li>
                        <li><i className="ri-mail-line me-2 text-primary"><FaEnvelope /></i> example@gmail.com</li>
                    </ul>
                    {showInvoiceButton && (
                        <button className="btn btn-warning bg-warning w-100" onClick={handleDownloadInvoice}>View Your Invoice</button>
                    )}
                </div>
               </div>
            </div>
        </div>
       </div>
     
        
    </>)
};
export default TourBookingSummery;
