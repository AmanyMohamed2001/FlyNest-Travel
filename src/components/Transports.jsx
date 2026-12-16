import React, {useContext} from 'react';
import {CartContext} from '../components/CartContext';
import transportData from './Data/Transport.json';
import {toast, ToastContainer} from 'react-toastify';
import 'react-toastify/ReactToastify.css';
import { BsFillSkipStartFill } from "react-icons/bs";
import { FiMapPin } from "react-icons/fi";
import { MdFlightTakeoff, MdGTranslate } from "react-icons/md";
import { FaCalendar, FaFilter } from "react-icons/fa";
import { RiUserSmileFill, RiStarSmileFill, RiRoadsterLine, RiSteeringLine, RiRepeatLine } from "react-icons/ri";
import { IoIosPricetags } from "react-icons/io";
import { GoStarFill } from "react-icons/go";
import './Navbar.css';
import { IoSettingsOutline } from "react-icons/io5";



function Transports() {
    const {cartItems , addToCart} = useContext(CartContext);
    const handleBookNow = (vehicle) => {      
        const alreadyInCart = cartItems.find(item => item.id === vehicle.id);
        if(!alreadyInCart){
            const item = {
            id: vehicle.id,
            title: vehicle.name,      
            image: vehicle.image,
            price: vehicle.price,
            persons: 1,               
        };
        addToCart(item)
            toast.success(`${vehicle.name} Added To Cart`);
        } else{
            addToCart({...vehicle, quantity: 1});
            toast.info("Already To Cart");
        }
    };


  return (<>
   <div className="main-wrapper bg-dark">
      <ToastContainer />
      <div className="container">
          <div className="row">
              <div className="col-lg-4 mb-4">
                  <div className="filter-sidebar shadow-sm">
                      <h5 className="fw-bold mb-4 d-flex align-items-center"><i className="ri-filter-3-fill me-2 text-secondary"><FaFilter /></i>Advanced Filter</h5>
                      <fieldset className="filter-section">
                          <legend><i className="ri-map-pin-line me-2"><FiMapPin /></i>Destination</legend>
                          <select name="" id="" className="form-select">
                              <option value="">Select Destination</option>
                              <option value="">USA</option>
                              <option value="">Turkey</option>
                              <option value="">Switzerland</option>
                              <option value="">Bora Bora</option>
                          </select>
                      </fieldset>
                      <fieldset className="filter-section">
                          <legend><i className="ri-flight-takeoff-line me-2"><MdFlightTakeoff /></i>Tour Type</legend>
                          <select name="" id="" className="form-select">
                              <option value="">Select Type</option>
                              <option value="">Adventure</option>
                              <option value="">Relaxation</option>
                              <option value="">Cultural</option>
                          </select>
                      </fieldset>
                       <fieldset className="filter-section">
                          <legend><i className="ri-calendar-event-line me-2"><FaCalendar /></i>Date Form</legend>
                          <input type="date" className="form-control" />
                      </fieldset>
                      <fieldset className="filter-section">
                          <legend><i className="ri-user-smile-line me-2"><RiUserSmileFill  /></i>Guests</legend>
                          <input type="number" className="form-control" min={1} placeholder='Number Of Guests'/>
                      </fieldset>
                      <fieldset className="filter-section">
                          <legend><i className="ri-star-smile-line me-2"><RiStarSmileFill /></i>Travel Rating</legend>
                          <div className="d-flex flex-wrap gap-2">
                              {[1,2,3,4,5].map((star) => (
                           <span key={star} className="rating-badge"><i className="ri-star-fill text-warning me-1"><GoStarFill /></i>{star}</span>                           
                          ))}
                          </div>
                      </fieldset>
                      <fieldset className="filter-section">
                          <legend><i className="ri-price-tag-3-line me-2"><IoIosPricetags /></i>Special Offers</legend>                        
                          <div className="form-check">
                          <input type="checkbox" id="linkely" className="form-check-input p-2" />
                          <label htmlFor="linkely" className='form-check-label'>Likely to Sell Out</label>
                          </div>
                          <div className="form-check">
                          <input type="checkbox" id='discount' className="form-check-input p-2"/>
                          <label htmlFor="discount" className='form-check-label'>Winter Discount</label>
                          </div>
                      </fieldset>
                       <fieldset className="filter-section">
                          <legend><i className="ri-translate-2 me-2"><MdGTranslate /></i>Languages</legend>
                          {["English","Spanish","French","Bangla"].map((lang,i) => (
                              <div className="form-check" key={i}>
                                  <input type="checkbox" id={lang} className="form-check-input p-2" />
                                  <label htmlFor={lang} className="form-check-label">{lang}</label>
                              </div>
                          ))}
                      </fieldset>
                  </div>
              </div>
              <div className="col-lg-8">
               <div className="row">
                {transportData.map((vehicle)=>(
                   <div className="col-lg-6 col-md-6 mb-4" key={vehicle.id}>
                   <div className="transport-card p-3 shadow-sm h-100 d-flex flex-column">
                   <div className="position-relative mb-3">
                   <img src={vehicle.image} className='img-fluid w-100 rounded-3' alt={vehicle.title} />
                   <span className="badge position-absolute top-0 end-0 m-2 bg-primary text-white"><i className="ri-start-fill me-1"><BsFillSkipStartFill /></i>
                   {vehicle.rating} ({vehicle.reviews})
                   </span>                    
                  </div>
                  <h6 className="fw-bold mb-1">{vehicle.name}</h6>
                  <div className="text-muted mb-2"><i className="ri-map-pin-line me-1"><FiMapPin /></i>{vehicle.location}</div>
                  <div className="d-flex flex-wrap gap-3 text-white mb-3 small">
                        <span className=""><i className='ri-roadster-line me-1 text-primary'><RiRoadsterLine /></i>{vehicle.mileage}</span>
                        <span><i className="ri-settings-2-line me-1 text-primary"><IoSettingsOutline /></i>{vehicle.transmission}</span>
                        <span><i className="ri-steering-line me-1 text-primary"><RiSteeringLine /></i>Trips: {vehicle.seats}</span>
                        <span><i className="ri-repeat-line me-1 text-primary"><RiRepeatLine /></i>Trips: {vehicle.trips}</span>                 
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-auto">
                    <span className="fw-semibold text-primary">${vehicle.price} <small>/Day</small></span>
                    <button className="btn btn-outline-primary btn-sm btn-dark-theme" onClick={()=>handleBookNow(vehicle)}>Book Now</button>
                  </div>
                 </div> 
                 </div>
                      ))}
                  </div>
                 
              </div>
          </div>
      </div>
    </div>
    </>)
}

export default Transports;
