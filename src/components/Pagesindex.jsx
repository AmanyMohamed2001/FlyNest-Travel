import React, { useEffect, useState, useContext } from 'react';
import { Link } from 'react-router-dom';
import { CiCalendarDate, CiLocationOn } from "react-icons/ci";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FaLocationDot } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
import { FaUser, FaStar, FaArrowRight, FaPlay, FaChartLine } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { MdOutlinePersonOutline, MdArrowOutward  } from "react-icons/md";
import { BsAirplaneFill } from "react-icons/bs";
import '../components/Home.css';
import { CartContext } from './CartContext';
import bgvideo from '../images/travel1.mp4';
import user1 from '../images/user-1.jpeg';
import user2 from '../images/user-2.png';
import user3 from '../images/user-3.png';
import user4 from '../images/user-4.jpeg';
import hand from '../images/hand.png';
import destination1 from '../images/destination-1.png';
import destination2 from '../images/destination-2.png';
import destination3 from '../images/destination-3.jpeg';
import destination4 from '../images/destination-4.png';
import destination5 from '../images/destination-5.png';
import destination6 from '../images/destination-6.png';
import destination7 from '../images/destination-7.png';
import Explore1 from '../images/explore-1.svg';
import Explore2 from '../images/explore-2.svg';
import Explore3 from '../images/explore-3.svg';
import Explore4 from '../images/explore-4.svg';
import Explore5 from '../images/explore-5.svg';
import ExploreImg1 from '../images/explore-img1.png';
import ExploreImg2 from '../images/explore-img2.png';
import ExploreImg3 from '../images/explore-img3.png';
import ExploreImg4 from '../images/explore-img4.png';
import ExploreImg5 from '../images/explore-img5.png';
import aboutbanner from '../images/about-banner-three.png';
import tst from '../images/testimonial-three-banner.png';
import tst2 from '../images/testimonial-1.jpeg';
import brand1 from '../images/brand-1.jpeg';
import brand2 from '../images/brand-2.jpeg';
import brand3 from '../images/brand-3.jpeg';
import brand4 from '../images/brand-4.png';
import brand5 from '../images/brand-5.png';
import news4  from '../images/news-4.png';
import news6  from '../images/news-6.png';
import news7  from '../images/news-7.png';
import tourData from '../components/Data/Tours.json';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import ToursDetails from './ToursDetails';
import Home from './Home';
import { TbBrandAo3 } from 'react-icons/tb';

function Pagesindex(){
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
   const [activeIndex , setActiveIndex] = useState(0);
   const tabs = [
    {title: 'Fishing & Swming' , img: Explore1 , ExploreImg: ExploreImg1},
    {title: 'Boating & Kayaking' , img: Explore2 , ExploreImg: ExploreImg2},
    {title: 'Trailers & Sports' , img: Explore3 , ExploreImg: ExploreImg3},
    {title: 'Mountain & Hill Hiking' , img: Explore4 , ExploreImg: ExploreImg4},
    {title: 'Paragliding Tours' , img: Explore5 , ExploreImg: ExploreImg5},
    {title: 'Music & Relaxing' , img: Explore2 , ExploreImg: ExploreImg2},
    {title: 'Surfing & Windsurfing' , img: Explore4 , ExploreImg: ExploreImg4},
    {title: 'Fishing & Swming' , img: Explore1 , ExploreImg: ExploreImg1},
   ];
    return(<>
   <div className="hero-header section min-vh-100 h-md-100-vh py-5 py-md-0">
    <video autoPlay muted loop playsInline className="hero-video">
      <source src={bgvideo} type="video/mp4" />
    </video>
    <div className="hero-overlay text-white">
      <div className="container">
        <div className="row">
          <div className="col-12 col-lg-8 col-xl-6 text-center text-md-start">
            <h1 className="hero-title">Plan tours to dream<br/> localions in just a few clicks!</h1>
            <p className="hero-description">Travel is an adventure that opens your eyes to new cultures, landscapes, and experiences.</p>
            <div className="d-flex flex-sm-row align-items-sm-center gap-3">
              <div className="users">
                <img src={user1} className='user-img' alt="User-images" />
                <img src={user2} alt="User-images" className="user-img" />
                <img src={user3} alt="User-images" className="user-img" />
                <img src={user4} alt="User-images" className="user-img" />
                <span>5k+</span>
              </div>
              <p className="m-0 px-3 fs-6 fw-semibold">Happy Customers</p>
              <img src={hand} alt="hand-images" className="img-fluid" width={40} height={40} />
            </div>
          </div>
        </div>
      </div>
      <div className="container w-100 travel-box p-4 bg-dark text-white rounded z-0">
        <div className="row align-items-center justify-content-between">
          <div className="col-6 col-lg-8 col-xl-2 text-center text-md-start travel-info" style={{borderRight:"1px solid rgba(248, 250, 252, 0.08)"}}>
            <label className="form-label fw-semibold fs-5 text-white">
              <i className="bi bi-geo-alt-fill me-2 fs-6"><FaLocationDot /></i>Destination
            </label>
            <select className='form-select bg-dark text-white border-secondary border-0'>
              <option>Chittagong, Turkish</option>
              <option>Bangkok, Thailand</option>
              <option>Istanbul, Turkey</option>
            </select>
          </div>
          <div className="col-6 col-lg-8 col-xl-2 text-center text-md-start travel-info" style={{borderRight:"1px solid rgba(248, 250, 252, 0.08)"}}>
            <label className="form-label fw-semibold fs-5 text-white">
              <i className="bi bi-clock me-2 fs-6"><BsAirplaneFill /></i>Tour Type
            </label>
            <select className='form-select bg-dark text-white border-secondary border-0'>
              <option>Pre-book Type</option>
              <option>Instant, Booking</option>
              <option>Custom Package</option>
            </select>
          </div>
          <div className="col-6 col-lg-8 col-xl-2 text-center text-md-start travel-info" style={{borderRight:"1px solid rgba(248, 250, 252, 0.08)"}}>
            <label className="form-label fw-semibold fs-5 text-white">
              <i className="bi bi-clock me-2 fs-6"><CiCalendarDate /></i>Date Form
            </label>
            <input id='datepicker' type="date" className='form-control bg-dark text-white border-secondary border-0' />
          </div>
          <div className="col-6 col-lg-8 col-xl-2 text-center text-md-start travel-info" style={{borderRight:"1px solid rgba(248, 250, 252, 0.08)"}}>
            <label className="form-label fw-semibold fs-5 text-white">
              <i className="bi bi-person me-2 fs-6"><MdOutlinePersonOutline /></i>Guests
            </label>
            <select className='form-select bg-dark text-white border-0'>
              <option>01</option>
              <option>02</option>
              <option>03</option>
              <option>04+</option>
            </select>
          </div>
          <div className="col-6 col-lg-8 col-xl-2 text-center text-md-start travel-info" style={{borderRight:"1px solid rgba(248, 250, 252, 0.08)"}}>
           <Link to="/" className='travel-btn fs-6 btn btn-primary fw-semibold' style={{backgroundColor:"#f26f55", border:"none", cursor:"pointer"}}>Search Plan</Link>
          </div>
        </div>
      </div>
    </div>
   </div>
   <div className="banner-container section bg-dark">
    <div className="container">
      <div className="row text-center mb-5">
        <div className="section-title mt-5 text-white">
          <p className='text-danger fs-4 fw-bold'>Special Offers</p>
          <h2>Winter Our Big Offers To Inspire You</h2>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-8 col-xl-6 mb-4 text-center text-md-start">
          <div className="banner-content z-1 py-5 px-4 rounded-3 banner-bg-1 text-white">            
            <h4 className='fs-1 fw-semibold'>Nearby Destinations Hotel</h4>
            <p className='pera'>Up to <span className='highlights-text text-danger'>50%</span> Off</p>
            <div className="location d-flex align-items-center">
              <i className="bi bi-geo-alt"><CiLocationOn /></i>
              <p className='name mb-0'>Bangkok, Thailand</p>
            </div>
            <Link to="/" className='btn banner-btn px-4 py-2'>Booking Now</Link>
          </div>
        </div>
        <div className="col-12 col-lg-8 col-xl-6 mb-4 text-center text-md-start">
          <div className="banner-content z-1 py-5 px-4 rounded-3 banner-bg-2 text-white">
            <p className="highlights-text text-white">Save Up To 50% On Your Next Trip</p>
            <h4 className='fs-1 fw-semibold'>50%</h4>
            <p className='pera fs-4 fw-bold'>Let's Explore Together the World!</p>
            <div className="location d-flex align-items-center">
              <i className="bi bi-geo-alt"><CiLocationOn /></i>
              <p className='name mb-0'>Bangkok, Thailand</p>
            </div>
            <Link to="/" className='btn banner-btn px-4 py-2'>Booking Now</Link>
          </div>
        </div>        
      </div>
    </div>
   </div>
   <div className="tours-container section bg-dark">
    <div className="container">
      <div className="row text-center mb-5">
        <div className="section-title d-flex align-items-center flex-column mt-5 text-white">
          <p className='text-danger fs-4 fw-bold'>Features Tours</p>
          <h2>Most Favorite Tours Place<br/>in The World</h2>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-8 col-xl-12 mb-4">
          <Swiper slidesPerView={4} spaceBetween={24}
          breakpoints={{1399:{slidesPerView:4},
            1199:{slidesPerView:3},
            991:{slidesPerView:2},
            767:{slidesPerView:1.5},
            0:{slidesPerView:1},}} className='mt-4 swiper position-relative w-100'>
            {tours.filter(tour => tour.id >=19 && tour.id <= 25)
            .map(tour => (
              <SwiperSlide key={tour.id}>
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
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
   </div>
   <ToursDetails/>
   <div className="about-section bg-dark section">
    <div className="container about">
      <div className="row">
        <div className="col-lg-6">
          <div className="section-title">
            <div className="row">
              <p className="text-danger fs-4 mt-3">Special Offers</p>
              <h2>Get The Best Travel Experience With Flynest</h2>
            </div>
          </div>
          <p className="about-pera">Travel is a transformative and enriching experience that allows individuals to explore new cultures and create lasting memories activity that has been practiced and continues to be a source of joy and inspiration.</p>
          <p className="about-pera">Discover our exclusive deals and special offers for an unforgettable travel experience.</p>
          <button className="btn">Learn More <i className="ri-arrow right-up-line"><MdArrowOutward /></i></button>
          <div className="user-icon d-flex gap-3 mt-4">
            <i className="ri-user-line"><FaUser /></i>
            <p className="about-pera">2,500 Peple Booked Tomrrow Land Event in the Last 24 hours</p>
          </div>
        </div>
        <div className="col-lg-6 mt-xl-0 mt-5">
          <div className="about-img">
            <img src={aboutbanner} alt="about-img" className='img-fluid rounded-4' />
          </div>
          <div className="row stats-box mt-5 text-center">
            <div className="col-md-4 mb-3">
              <h3 className="text-white">150K</h3>
              <p className="text-muted">Happy Traveller</p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 className="text-white">95.7%</h3>
              <p className="text-muted">Satisfaction Rate</p>
            </div>
            <div className="col-md-4 mb-3">
              <h3 className="text-white">5000+</h3>
              <p className="text-muted">Tour Completed</p>
            </div>
          </div>
        </div>
      </div>
    </div>
   </div>
   <div className="tours-container section tours-container-2 position-relative bg-dark">
    <div className="container">
      <div className="row text-center mb-5">
        <div className="section-title d-flex align-items-center flex-column">
          <p className='text-danger fs-4 fw-bold'>Features Tours</p>
          <h2>Most Favorite Tours Place<br/>in The World</h2>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-12 col-lg-8 col-xl-12 mb-4">
          <Swiper slidesPerView={4} spaceBetween={24}
          breakpoints={{1399:{slidesPerView:4},
            1199:{slidesPerView:3},
            991:{slidesPerView:2},
            767:{slidesPerView:1.5},
            0:{slidesPerView:1},}} className='mt-4 swiper position-relative w-100'>
            {tours.filter(tour => tour.id >= 25 && tour.id <= 30)
            .map(tour => (
              <SwiperSlide key={tour.id}>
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
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
   </div>
   <div className="destination-container section bg-dark">
    <div className="container">
      <div className="row text-center mb-5">
        <div className="section-title d-flex align-items-center flex-column mt-5 text-white">
          <p className='text-danger fs-4 fw-bold'>Destination List</p>
          <h2>Explore The Beautful <br />Places Around The World</h2>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row">
        <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
          <div className="destination-item w-100 rounded-3 text-white">
            <img src={destination1} alt="destination-image" />
            <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>          
          <div className="destination-info p-4 w-100">
            <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Spain</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Malaga View</div>
            </div>
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight /></i></div>
          </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
          <div className="destination-item w-100 rounded-3 text-white">
             <img src={destination2} alt="destination-image" />
             <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>          
             <div className="destination-info p-4 w-100">
             <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Spain</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Malaga View</div>
             </div>
             <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
          </div>
          </div>
        </div>
        <div className="col-xl-4 col-lg-7 col-md-7 mb-4 mb-lg-2">
          <div className="destination-item w-100 rounded-3 text-white">
              <img src={destination3} alt="destination-image" />
              <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>          
              <div className="destination-info p-4 w-100">
              <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Spain</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Malaga View</div>
            </div>           
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
          </div>
        </div>
        </div>
        <div className="destnation-gallery">
          <div className="row mt-4">
            <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
              <div className="destination-item w-100 rounded-3 text-white">
                <img src={destination4} alt="destination-image" />
                <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>          
                <div className="destination-info p-4 w-100">
               <div className="destnation-name">
                <p className="pera m-0 fs-2 fw-bold text-white">Switzerland</p>
               <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Zurich View</div>
             </div>
            </div>
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
          </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
              <div className="destination-item w-100 rounded-3 text-white">
               <img src={destination5} alt="destination-image" />
               <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>          
               <div className="destination-info p-4 w-100">
            <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Australia</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Zurich View</div>
            </div>
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
               </div>
               </div>
            </div>
            <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
               <div className="destination-item w-100 rounded-3 text-white">
               <img src={destination6} alt="destination-image" />
               <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>            
               <div className="destination-info p-4 w-100">
            <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Canada</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Toronto View</div>
            </div>
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
               </div>
              </div>
             </div>
             <div className="col-lg-3 col-md-6 col-sm-6 mb-4">
              <div className="destination-item w-100 rounded-3 text-white">
               <img src={destination7} alt="destination-image" />
               <div className="rating-badge"><i className="ri-star-s-fill"><FaStar /></i> 4.5</div>
               <div className="destination-info p-4 w-100">
            <div className="destnation-name">
              <p className="pera m-0 fs-2 fw-bold text-white">Canada</p>
              <div className="location d-flex gap-2"><i className="ri-map-pin-line me-1"><FaLocationDot /></i> Toronto View</div>
            </div>
            <div className="arrow-btn"><i className="ri-arrow-right-line"><FaArrowRight/></i></div>
               </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   </div>
   <div className="explore-section section bg-dark">
    <div className="container">
      <div className="row text-center">
        <div className="section-title text-white d-flex align-items-center flex-column mt-2">
          <p className='fs-5'>Explore The World</p>
          <h2 className='text-danger'>Our Best Offer Package <br /> For You</h2>
        </div>
      </div>
      <div className="row py-5 mt-5">
        <div className="col-lg-6">
          <div className="explore-tabs-wrap p-4 pd-2 rounded-3">
            {tabs.map((tab, index) => (
              <div key={index} onMouseEnter={() => setActiveIndex(index)} style={{cursor: 'pointer'}} onClick={() => setActiveIndex(index)} className={`explore-tabs mb-4 ${activeIndex === index ? 'active' : ''}`}>
                <h3><img src={tab.img} className='me-3 img fluid' alt={tab.title} />{tab.title}</h3>
                <p>{tab.description}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-6 explore-content text-white">
            <h3 className='mb-3'>{tabs[activeIndex].title}</h3>
            <span><p className="m-0 mb-3 ps-3">Egypt possesses a diverse range of tourism assets, blending the rich aura of history and the legacy of ancient civilizations with a temperate climate and stunning beaches. This makes it an appealing destination for various forms of tourism—cultural, recreational, medical, and eco-tourism. The benefits of travel extend beyond economic impact; it offers visitors the chance to discover new cultures, rejuvenate their energy, and explore iconic landmarks that reflect the unique identity of each location.</p></span>
            <span><p className="m-0 mb-2 ps-3">Paris possesses a diverse range of tourism assets, blending the rich aura of history and the egacy of ancient civilizations with a temperate climate and stunning beaches. This makes it an appealing destination for various forms of tourism—cultural, recreational, medical, and eco-tourism. The benefits of travel extend beyond economic impact; it offers visitors the chance to discover new cultures, rejuvenate their energy, and explore iconic landmarks.</p></span>
            <div className="explore-image">
              <img src={tabs[activeIndex].ExploreImg} className='img-fluid rounded-4' alt="" />
            </div>
        </div>
      </div>
    </div>
   </div>
   <div className="testimonial-container section bg-dark">
  <div className="container">
    <div className="row text-center mb-5 text-white">
      <div className="section-title">
        <p>Testimonials</p>
        <h2>What People Have Said <br />About Our Service</h2>
      </div>
    </div>
  </div>
  <div className="container">
    <div className="row align-items-center">
      <div className="col-lg-6 col-md-12">
        <Swiper className="tst-swiper" loop={true}>
          <SwiperSlide>
            <div className="tst-item">
              <div className="tst-user d-flex align-items-center gap-2">
                <img src={tst} width={50} height={50} className="img-fluid rounded-circle border-white" alt="Testimonial User" />
                <p className="mb-0 fw-bold text-white fs-6">David Malan <span className="fw-normal"> - Travel Enthusiast</span></p>
              </div>
              <div className="tst-ratings mt-3 mb-4">
                <i className="ri-star-fill"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
              </div>
              <p className="fw-bold fs-5 mb-4 text-white">
                We help you plan your trip with ease—from choosing the perfect destination to booking experiences that will leave a lasting,
                unforgettable impression. Whether you are looking for a relaxing beach getaway or a journey through historical and cultural landmarks,
                you will find everything you need here to inspire your next adventure.
              </p>
              <div className="tst-footer d-flex align-items-center justify-content-between">
                <Link to="#" className="text-white text-decoration-none fw-semibold text-uppercase fs-4 m-0">Fly<span style={{ color: "rgb(242,111,85)" }}>n</span>est</Link>
                <p className="mb-0">Jan 20,2026</p>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="tst-item">
              <div className="tst-user d-flex align-items-center gap-2">
                <img src={tst2} width={50} height={50} className="img-fluid rounded-circle border-white" alt="Testimonial User" />
                <p className="mb-0 fw-bold text-white fs-6">David Malan <span className="fw-normal"> - Travel Enthusiast</span></p>
              </div>
              <div className="tst-ratings mt-3 mb-4">
                <i className="ri-star-fill"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
                <i className="ri-star-fill ps-1"><FaStar /></i>
              </div>
              <p className="fw-bold fs-5 mb-4 text-white">
                We help you plan your trip with ease—from choosing the perfect destination to booking experiences that will leave a lasting,
                unforgettable impression. Whether you are looking for a relaxing beach getaway or a journey through historical and cultural landmarks,
                you will find everything you need here to inspire your next adventure.
              </p>
              <div className="tst-footer d-flex align-items-center justify-content-between">
                <Link to="#" className="text-white text-decoration-none fw-semibold text-uppercase fs-4 m-0">Fly<span style={{ color: "rgb(242,111,85)" }}>n</span>est</Link>
                <p className="mb-0">Jan 20,2026</p>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="col-lg-6 col-md-12">
        <div className="tst-banner rounded-5 overflow-hidden position-relative">
          <img src={tst} alt="testimonial-image" className="img-fluid" />
          <span className="bi bi-play-fill"><FaPlay className='fs-3' style={{marginLeft: '5px'}} /></span>
        </div>
      </div>
    </div>
  </div>
   </div>
   <div className="brands-container section bg-dark">
    <div className="container">
      <div className="row">
        <Swiper className='brand-swiper mt-4' slidesPerView={4} spaceBetween={30} loop={true} autoPlay={true} centeredSlides={true}>
          <SwiperSlide>
            <div className="brand-image"><img className='img-fluid' src={brand1} alt="brand-image" /></div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-image"><img className='img-fluid' src={brand5} alt="brand-image" /></div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-image"><img className='img-fluid' src={brand3} alt="brand-image" /></div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-image"><img className='img-fluid' src={brand4} alt="brand-image" /></div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="brand-image"><img className='img-fluid' src={brand2} alt="brand-image" /></div>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
   </div>
   <div className="blog-section section bg-dark">
    <div className="container">
      <div className="row text-center mb-5">
        <div className="section-title mt-5 text-white">
          <p className="text-success fs-3">News & Article</p>
        <h2 className="">Latest News & Articles From The <br /> Blog Posts</h2>
        </div>
      </div>
    </div>
    <div className="container">
      <div className="row g-4">
        <div className="col-lg-4">
          <div className="blog-card">
            <div className="blog-img">
              <img src={news4} alt="" className="card img-top rounded-3" />
            </div>
            <div className="blog-card-body">
              <h6 className="mb-2">Tour Guide</h6>
              <h5 className="card-title text-white">The World is a Book and Those Who do not Travel Read Only One Page. </h5>
              <div className="d-flex justify-content-between align-items-center my-4">
                <div className="authors d-flex">
                  <img src={user1} alt="user-image" />
                  <img src={user2} alt="user-image" />
                  <img src={user3} alt="user-image" />
                  <img src={user4} alt="user-image" />
                </div>
                <span>10 Min Read</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="blog-card">
            <div className="blog-img">
              <img src={news6} alt="" className="card img-top rounded-3" />
            </div>
            <div className="blog-card-body">
              <h6 className="mb-2">Tour Guide</h6>
              <h5 className="card-title text-white">The World is a Book and Those Who do not Travel Read Only One Page. </h5>
              <div className="d-flex justify-content-between align-items-center my-4">
                <div className="authors d-flex">
                  <img src={user1} alt="user-image" />
                  <img src={user2} alt="user-image" />
                  <img src={user3} alt="user-image" />
                  <img src={user4} alt="user-image" />
                </div>
                <span>10 Min Read</span>
              </div>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="blog-card">
            <div className="blog-img">
              <img src={news7} alt="" className="card img-top rounded-3" />
            </div>
            <div className="blog-card-body">
              <h6 className="mb-2">Tour Guide</h6>
              <h5 className="card-title text-white">The World is a Book and Those Who do not Travel Read Only One Page. </h5>
              <div className="d-flex justify-content-between align-items-center my-4">
                <div className="authors d-flex">
                  <img src={user1} alt="user-image" />
                  <img src={user2} alt="user-image" />
                  <img src={user3} alt="user-image" />
                  <img src={user4} alt="user-image" />
                </div>
                <span>10 Min Read</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
   </div>
   <div className="price-section section bg-dark">
    <div className="container">
      <div className="section-title text-center mb-5">
           <div className="row text-white">
            <p className="text-danger mt-5" style={{fontSize:"20px"}}>Package Pricing Plan</p>
            <h2 className="">Simply Choose The Pricing Plan <br /> That Fits You Best</h2>        
           </div> 
     </div>
     <div className="container">
      <div className="row g-4">
        <div className="col-lg-4">
        <div className="pricing-card">
          <h5>Basic</h5>
          <p className="mb-3">Best for personal and basic needs</p>
          <div className="pricing-content d-flex align-item-center gap-3 border-top">
            <h2>$10</h2>
            <span>One-time payment</span>
          </div>
          <ul className='list-unstyled mt-4'>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>20+ Partners</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Mass Messaging</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Carefully curated trips tailored to your taste and budget.</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Online booking engine</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Business Card Scanner</li>
          </ul>
          <button className="btn text-white">Try Now <i className="ri-arrow-right-up-line"><MdArrowOutward/></i></button>
          <p className="text-white mt-3">Per month +2% per online Booking</p>
        </div>
        </div>
        <div className="col-lg-4">
        <div className="pricing-card">
          <h5>Pro <span className="popular-tag text-white">popular</span></h5>
          <p className="mb-3">Best for personal and basic needs</p>
          <div className="pricing-content d-flex align-item-center gap-3 border-top">
            <h2>$77</h2>
            <span>One-time payment</span>
          </div>
          <ul className='list-unstyled mt-4'>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>20+ Partners</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Mass Messaging</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Carefully curated trips tailored to your taste and budget.</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Online booking engine</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Business Card Scanner</li>
          </ul>
          <button className="btn text-white">Try Now <i className="ri-arrow-right-up-line"><MdArrowOutward/></i></button>
          <p className="text-white mt-3">Per month +2% per online Booking</p>
        </div>
        </div>
        <div className="col-lg-4">
        <div className="pricing-card">
          <h5>Custom</h5>
          <p className="mb-3">Best for personal and basic needs</p>
          <ul className='list-unstyled mt-4'>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Mass Messaging</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Carefully curated trips.</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Unlimited Everything</li>
            <li className="mb-4"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Plan your next adventure with simple.</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Plan your tourism adventure.</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Online booking engine</li>
            <li className="mb-4 disabled-li"><i className="ri-chek-line"><IoMdCheckmarkCircleOutline /></i>Business Card Scanner</li>
          </ul>
          <button className="btn text-white">Contact <i className="ri-arrow-right-up-line"><MdArrowOutward/></i></button>
          <p className="text-white mt-3">Please contact anytime</p>
        </div>
        </div>
     </div>
     </div>
    </div>
   </div>
    </>);
}

export default Pagesindex;
