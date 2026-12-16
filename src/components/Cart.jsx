import React, { useState, useContext } from "react";
import './Home.css'; 
import {CartContext} from '../components/CartContext';
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaMap } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import { IoBagCheckOutline } from "react-icons/io5";
import ConfirmYourBooking from "./ConfirmYourBooking";


function Cart(){
    const {cartItems, addToCart, removeFromCart} = useContext(CartContext);
    const [showCheckout, setShowCheckout] = useState(false);
    const navigate = useNavigate();
    const [bookingDate, setBookingDate] = useState(new Date().toISOString().split("T")[0]);
    const increaseQty = (id, type) => {
    const item = cartItems.find(
    (i) => String(i.id) === String(id) && i.type === type
     );

     if (item) {
     addToCart({
      ...item,
      quantity: (item.quantity || 1) + 1,
     });
      }
    };

    const decreaseQty = (id, type) => {
    const item = cartItems.find(
    (i) => String(i.id) === String(id) && i.type === type
     );

     if (item) {
     if ((item.quantity || 1) > 1) {
      addToCart({
        ...item,
        quantity: (item.quantity || 1) - 1,
      });
    } else {
      removeFromCart(id, type);
    }
  }
};
    const subtotal = cartItems.reduce((sum,item) => sum + (parseFloat(item.price) || 0) * (item.quantity || 1), 0 );
    const vat = subtotal * 0.05;
    const grandTotal = subtotal + vat;
    if(showCheckout){
        return <ConfirmYourBooking cartItems={cartItems} bookingDate={bookingDate} />
        
    }
    return (<>
    <div className="cartpage-wrapper">
        <div className="container cartpage-container">
            <div className="cartpage-header my-4">
                <h2 className="cartpage-title">Tour Cart Summary</h2>
             <p className="cartpage-breadcrumb">Home → Your Cart</p>
             <div className="cartpage-steps fw-bold d-flex justify-content-center gap-2">
                 <span className="step step-active">1</span>
                 <span className="step">2</span>
                 <span className="step">3</span>
                 <span className="step">4</span>
                 <span className="step">5</span>
             </div>             
            </div>
            <div className="row cartpage-content">
                <div className="col-lg-8 col-md-12 cart-age-cart">
                    <h4 className="text-primary">Your Cart Details</h4>
                    {cartItems.length === 0? (
                        <div className="cart-empty text-center p-4 bg-dark text-light rounded">
                            <i className="ri-shopping-cart2-line fs-1"><AiOutlineShoppingCart/></i>
                            <h5>Your Cart Is Currenty Empty</h5>
                            <p>Looks Like You haven't Added Any Bookings Yet.</p>
                            <div className="d-flex justify-content-center gap-2">
                                <Link to="/hotel" className="btn btn-outline-warning">Browse Hotel</Link>
                                <Link to="/transports" className="btn btn-outline-primary">Book Transport</Link>
                                <Link to="/restaurants" className="btn btn-outline-success">Find Restaurants</Link>
                            </div>
                        </div>
                    ):(
                        <div className="table-responsive">
                            <table className="table table-dark table-hover cart-table">
                                <thead className="table-light">
                                    <tr>
                                        <th>Package</th>
                                        <th>Price</th>
                                        <th>Remove</th>
                                    </tr>
                                </thead>
                                <tbody>
                                {cartItems.map((item) => (
                                    <tr key={item.id}>
                                        <td className="d-flex align-items-center gap-3">
                                            <img src={item.image} alt={item.title} width="80" className="rounded"
                                            onError={(e) => (e.target.src = "/default-hotel.png")}/>
                                            <strong>{item.name || item.title}</strong>
                                            <br />
                                            <small>
                                                {item.persons} persons
                                                {item.persons > 1 ? "s" : ""}
                                            </small>
                                            <br />
                                            <small className="text-capitalize">{item.type}</small>
                                        </td>
                                        <td>
                                            <div className="d-flex align-items-center gap-1">
                                                <button className="btn btn-sm btn-light" onClick={()=> decreaseQty(item.id, item.type)}>-</button>
                                                <span>{item.quantity || 1}</span>
                                                <button className="btn btn-sm btn-light" onClick={()=> increaseQty(item.id, item.type)}>+</button>
                                            </div>
                                        </td>
                                        <td>${((parseFloat(item.price) || 0) * (item.quantity || 1)).toFixed(2)}</td>
                                        <td className="ri-delete-bin-line text-danger fs-5" role="button" title="Remove item"
                                        onClick={()=>removeFromCart(item.id, item.type)}></td>
                                    </tr>                                   
                                ))}
                            </tbody>
                            </table>
                        </div>
                    )}
                </div>
                <div className="col-lg-4 col-md-12 mt-4 mt-md-0">
                    <div className="p-3 bg-dark text-light rounded">
                        <h5>
                            Total{""}
                            <span className="float-end text-success">${subtotal.toFixed(2)}</span>
                        </h5>
                        <p className="fw-bold mt-3">Select Travel Date</p>
                        <input type="date" value={bookingDate} onChange={(e)=> setBookingDate(e.target.value)}
                        min={bookingDate} className="form-control mb-3"/>
                        <p><i className="ri-map-pin-line me-2 text-warning"><FaMap /></i>Destination Selected</p>
                        <div className="border-top pt-2 mt-2">
                            <p>Sub Total <span className="float-end">${subtotal.toFixed(2)}</span></p>
                            <p>VAT (5%) <span className="float-end">${vat.toFixed(2)}</span></p>   <hr/>                 
                            <h6>Grand Total <span className="float-end">${grandTotal.toFixed(2)}</span></h6>
                            <button className="btn next-btn w-100 fw-bold mt-3" disabled={cartItems.length===0} 
                            onClick={() => navigate('/confirmyourbooking')}>Continue & Next</button>
                            <div className="mt-3 small">
                                <i className="ri-checkout-circel-line text-sucess me-1"><IoBagCheckOutline /></i>Free Cancellation Up To 24h In Advance
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    </>);
}

export default Cart;