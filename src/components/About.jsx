import React from 'react'
import { FaUser} from "react-icons/fa";
import { MdArrowOutward  } from "react-icons/md";
import aboutbanner from '../images/about-banner-three.png';
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import brand1 from '../images/brand-1.jpeg';
import brand2 from '../images/brand-2.jpeg';
import brand3 from '../images/brand-3.jpeg';
import brand4 from '../images/brand-4.png';
import brand5 from '../images/brand-5.png';

function About() {
  return (<>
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
    <div className="brands-container section bg-dark">
        <div className="container">
          <div className="row">
            <Swiper className='brand-swiper mt-5' slidesPerView={4} spaceBetween={30} loop={true} autoPlay={true} centeredSlides={true}>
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
  </>)
}

export default About