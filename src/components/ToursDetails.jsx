import React from "react";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import './Home.css';
import { FaLocationDot } from "react-icons/fa6";
import { FaUser, FaCalendarCheck  } from "react-icons/fa";
import { AiOutlineShoppingCart } from "react-icons/ai";
import tourData from '../components/Data/Tours.json';
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import 'swiper/css';
import img1 from '../Images/image14.png';
import img2 from '../Images/image10.jpeg';
import img3 from '../Images/image8.jpeg';
import img4 from '../Images/image3.png';
import { useNavigate, useParams } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import 'react-toastify/ReactToastify.css';

function ToursDetails() {
    const navigate = useNavigate();
    const { id } = useParams();
    const tour = tourData.find((t) => String(t.id) === String(id));

    const fallbackTour = {
        id: 'fallback',
        title: "Dusitd2 Samyan Bangkok",
        location: "Bangkok, Thailand",
        duration: '3 Day 2 Night',
        persons: '2 Person',
        price: '$118',
        rating: '4.7',
        reviews: '20',
        image: img1,
        description: 'A premium stay in the heart of Bangkok with modern amenities, local culture, and easy access to top attractions.'
    };

    const selectedTour = tour || fallbackTour;
    const addToCart = (tour) => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
       /* if(event){
            event.stopPropagation();
            event.preventDefault();
        }
        let cart = [];
        const storedCart = localStorage.getItem("cart");
        if (storedCart) {
            try {
                cart = JSON.parse(storedCart);
            } catch (error) {
                cart = [];
            }
        }*/
        const alreadyAdded = cart.find((item) => item.id === tour.id);
        if(!alreadyAdded){
            cart.push(tour);
            localStorage.setItem("cart", JSON.stringify(cart));
            window.dispatchEvent(new CustomEvent('cartUpdated', {details: cart.length}));
            toast.success('Tour Added To Cart!',{
                position: "top-right",
                autoClose: 1500,
                onClose: () => navigate('/cart')
            });
        }
        else{
            toast.info('Tour Already Added To Cart!',{
                position: "top-right",
                autoClose: 1500,            
            });
        }
    }

    return (<>
        <div className="tour-detail-page">
            <div className="tour-slider">
                <Swiper onClick={(e)=> addToCart(tourData, e)}
                    modules={[Autoplay]}
                    slidesPerView={1.8}
                    spaceBetween={30}
                    centeredSlides={true}
                    loop={true}
                    autoplay={{delay: 2500, disableOnInteraction: false,}}className="tourSwiper" >
                    <SwiperSlide>
                        <img src={img1} className="tour-slide-img" alt="slider1" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img2} className="tour-slide-img active-slide" alt="slider2" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img3} className="tour-slide-img" alt="slider3" />
                    </SwiperSlide>
                    <SwiperSlide>
                        <img src={img4} className="tour-slide-img active-slide" alt="slider4" />
                    </SwiperSlide>
                </Swiper>
            </div>
        </div>
        <div className="about-detail-section pt-5">
            <div className="container">
                <div className="row">
                    <div className="col-md-8">
                        <h4 className="tour-title">{selectedTour.title}</h4>
                        <div className="d-flex gap-3 align-items-center mb-3">
                            <span><i className="ri-map-pin-line"><FaLocationDot/></i>{selectedTour.location}</span>
                            <span><i className="ri-calendar-2-line"></i>{selectedTour.duration}</span>
                            <span><i className="ri-user-3-line"><FaUser/></i>{selectedTour.persons}</span>
                        </div>
                        <div className="d-flex justify-content-center align-items-center mb-4">
                            <div>
                                <strong>From <span className="fs-2">{selectedTour.price}</span></strong>
                            </div>
                            <div className="text-warning">
                                <i className="ri-start-fill"></i>{selectedTour.rating} ({selectedTour.reviews} reviews)
                            </div>
                        </div>
                        <section className="mb-4">
                            <h5 className="mb-2">About</h5>
                            <p>Here is a quick tour of some of the world’s most captivating landmarks worth visiting: The Giza Pyramids (Egypt)—a testament to the grandeur of human history and the ingenuity of the Pharaohs; visiting the pyramids and enjoying Cairo’s historic sites, such as Khan el-Khalili, offers a journey back in time. The Burj Khalifa and Dubai (UAE)—an icon of modern architecture and a global hub for entertainment and shopping, where futuristic modernity blends with the enchanting allure of the desert.</p>
                            <p>Sed Ut Perspicialtis Unde Omnis Iste Natus Error Sit Voluptatem</p>
                        </section>
                        <div className="row border rounded p-2">
                            <div className="col-md-6">
                                <h5 className="mb-2">Inclided</h5>
                                <ul className="list-unstyle-detail">
                                   <li>Welcome Breakfast</li>
                                   <li>All Enter Tickets</li>
                                   <li>Lunch & Dinner</li>
                                   <li>Evening Snacks</li>
                                   <li>First Aid</li>
                                </ul>
                            </div>
                            <div className="col-md-6">
                                <h5 className="mb-2">Exclude</h5>
                                <ul className="list-unstyle-detail">
                                   <li>Personal Expenses</li>
                                   <li>Unmentioned Activities</li>
                                   <li>Additional Service</li>
                                </ul>
                            </div>
                        </div>
                        <section className="mt-4">
                            <h5 className="mb-3">Tour Plan</h5>
                            <div className="accordion" id="tourPlanAccordion">
                               {["Day 1", "Day 2", "Day 3"].map((day, index) => (
                                 <div className="accordion-item" key={index}>
                                   <h2 className="accordion-header" id={`heading${index}`}>
                                    <button className={`accordion-button ${index > 0 ? "collapsed" : ""}`}
                                    type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`}
                                    aria-expanded={index === 0} aria-controls={`collapse${index}`}>
                                        {day} = {selectedTour.location}
                                    </button>
                                 </h2>
                                 <div aria-labelledby={`heading${index}`} data-bs-parent="#tourPlanAccordion"
                                 className={`accordion-collapse collapse ${index === 0 ? "show" : ""}`} id={`collapse${index}`}>
                                    <div className="accordion-body bg-dark text-white">
                                        <p>Experience beauty, tranquility, and luxury in this enchanting oasis.<br/>Break away from your routine and enjoy your holiday with us.<br/>Adventures await that you have yet to discover.</p>
                                        <ul className="list-unstyle-detail">
                                            <li>personal Expenses</li>
                                            <li>Unmentioned Activities</li>
                                            <li>Additional Service</li>
                                        </ul>
                                        {day}
                                    </div>
                                 </div>
                               </div>
                             ))}
                            </div>
                        </section>
                        <section className="mt-4">
                            <h5 className="mb-2">Policy</h5>
                            <p>Tourism policy refers to the strategic framework and guidelines established by governments to manage and promote tourism activities.<br/>Tourism is the bridge that carries us from ignorance of the "other" to understanding them and respecting their culture.</p>                          
                            <p>Tourism is not merely about visiting new places; it is a lasting change in how we view life.<br/>Tourism is medicine for the soul; it revitalizes you and opens your eyes to the beauty of this vast universe.</p>
                            <ol className="list-numbered">
                                <li>Discoveries of the World: We have a truly unique opportunity to explore the wonders of nature and learn about the civilizations of other peoples.</li>
                                <li>Cultural exchange is a universal language that brings people together, fostering values ​​of tolerance, human connection, and respect for diverse customs and traditions.</li>
                                <li>Relaxation and Rejuvenation: Travel revitalizes both mind and body, helping to relieve the stresses of daily life.</li>
                            </ol>
                        </section>                       
                    </div>
                <div className="col-md-4">
                    <div className="p-4 rounded-4 shadow-lg booking-widget bg-dark text-white">
                        <h6 className="text-muted mb-2">From</h6>
                        <h3 className="fw-bold text-light mb-4"><span className="text-secondary">{selectedTour.price}</span></h3>
                        <form action="">
                            <div className="mb-3">
                                <label className="text-light p-3" htmlFor="">Guests</label>
                                <select name="" id="" className="form-select bg-dark border-secondary text-white">
                                    <option value="">1 Guest</option>
                                    <option value="">2 Guests</option>
                                    <option value="">3 Guests</option>
                                </select>
                            </div>
                            <button type="button" onClick={()=> addToCart(selectedTour)}
                             className="btn btn-secondary w-100 mt-3 d-flex align-items-center justify-content-center gap-2">
                                <i className="ri-shopping-cart-line fs-5"><AiOutlineShoppingCart/></i><span>Book Now</span>
                             </button>
                        </form>
                        <div className="small mt-4 text-muted border-top pt-3">
                            <i className="ri-check-double-line text-success me-2"><FaCalendarCheck /></i>
                           Free Cancellation - Up To 24th Advance
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </div>
        <ToastContainer position="top-right" 
          autoClose={1500} 
          limit={3}
          enableMultiContainer={false}/>
    </>);
}

export default ToursDetails;
