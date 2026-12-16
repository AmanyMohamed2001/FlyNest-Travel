import React ,{useEffect, useState, useContext} from 'react'
import './Navbar.css';
import { CartContext } from './CartContext';
import tourData from './Data/Tours.json';
import { Link } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/ReactToastify.css';
import { FaFilter, FaCalendar, FaUser } from "react-icons/fa";
import { FiMapPin } from "react-icons/fi";
import { MdFlightTakeoff, MdGTranslate } from "react-icons/md";
import { RiUserSmileFill, RiStarSmileFill  } from "react-icons/ri";
import { GoStarFill } from "react-icons/go";
import { IoIosPricetags } from "react-icons/io";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { FaLocationDot } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";



function Tours() {
    const [tours, setTours] =useState([]);
       const [visibleCount, setVisibleCount] = useState(6);
       const {cartItems, addToCart} = useContext(CartContext);
       useEffect(() => {
       setTours(tourData);
       }, []);
       const [toastMassage, setToastMessage] = useState({id: null , text: ''});
       const handleBookNow = (tour) => {
       const alreadyInCart = cartItems.find((item) => item.id === tour.id);
      
      if (alreadyInCart) {
        setToastMessage({ id: tour.id, text: "Tour is already in the cart!" });
       } else {
        addToCart({ ...tour, quantity: 1 });
        setToastMessage({ id: tour.id, text: "Tour added to cart!" });
       }
    
        setTimeout(() => {
        setToastMessage({ id: null, text: '' });
       }, 2500);
     };
     const loadMore = () =>{
        setVisibleCount((prev) => prev + 6);
     };

  return (<>
  <div className="main-wrapper bg-dark">
    <ToastContainer position='top-right' autoClose={2500} theme='dark'/>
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
              {tours.slice(0,visibleCount).map((tour)=>(
                 <div className="col-lg-6 col-md-4 mb-4" key={tour.id}>
                 <div className="card h-100 tour-card shadow-sm position-relative">
                 <div className="position-relative">
                 <Link to={`/tours-details/${tour.id}`} className=''>
                 <img src={tour.image} className='card-img-top w-100 rounded-3' alt={tour.title} /></Link>
                 {toastMassage.id === tour.id && (
                   <div className="position-absolute top-50 start-50 translate-middle bg-dark bg-opacity-75 text-white px-3 py-2 rounded-2 small text-nowrap"
                    style={{ zIndex: 10 }}>{toastMassage.text}</div> )}
                    <i className='ri-shopping-cart-2-line fs--5 text-white position-absolute top-0 end-0 m-2'
                    role='button' onClick={() => handleBookNow(tour)}><AiOutlineShoppingCart /></i>
                    </div>
                 <div className="card-body py-3">
                   <h5 className="card-title fw-semibold mb-1">{tour.title}</h5>
                   <p className="mb-3"><i className="ri-map-pin-line"><FaLocationDot/></i>{tour.location}</p>
                    <div className="d-flex flex-warp justify-content-between small mb-3 p-2 rounded-2" style={{backgroundColor:"rgb(75 80 85 / 80%)"}}>
                    <div className="me-3"><i className="ri-time-line me-1"><IoTime /></i>{tour.duration}</div>
                    <div className=""><i className="ri-user-line me-1"><FaUser /></i>{tour.person}</div>
                    </div>
                    <div className="d-flex mt-2 align-items-center justify-content-between small">
                    <div className="ms-5" style={{color:"#8f94a3"}}>
                     From <span className="text-white fw-bold">{tour.price}</span>
                    </div>
                    <div><i className="text-start-fill tet-warning me-1"></i><span>{tour.rating}({tour.reviews})</span></div>
                    </div>
                    </div>
                    </div> 
                        </div>
                    ))}
                </div>
                {visibleCount < tours.length && (
                    <div className="text-center mb-4">
                        <button className="btn btn-primary px-4 py-2" onClick={loadMore}>Load More</button>
                    </div>
                )}
            </div>
        </div>
    </div>
  </div>

  </> )
}

export default Tours;