import './Home.css';
import React from 'react';
import { Link } from 'react-router-dom';
import { FaMap, FaQuestion, FaHome } from "react-icons/fa";
import { FaPhone } from "react-icons/fa6";
import { IoMail, IoLocation } from "react-icons/io5";
import { IoIosInformationCircle, IoIosArrowForward } from "react-icons/io";
import { RiSendPlaneFill } from "react-icons/ri";
import { AiOutlineQuestionCircle } from "react-icons/ai";

function Footer() {
    return (<>
    <footer className='bg-dark footer-section text-white pt-5'>
        <div className="container">
            <div className="row gy-4">
                <div className="col-lg-3 col-md-6">
                    <h4 className="mb-3">Company</h4>
                    <ul className="text-white">
                        <li><Link to="#" className='footer-link'><i className="ri-arrow-s-line"><IoIosArrowForward /></i>About Us</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-arrow-s-line"><IoIosArrowForward /></i>News</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-arrow-s-line"><IoIosArrowForward /></i>FAQ</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-arrow-s-line"><IoIosArrowForward /></i>Contact</Link></li>                  
                    </ul>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="mb-3">Explore</h4>
                    <ul className="text-white">
                        <li><Link to="#" className='footer-link'><i className="ri-map-pin-line"><IoLocation  /></i>Tour Listings</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-map-pin-line"><IoLocation  /></i>Destination</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-question-line"><AiOutlineQuestionCircle  /></i>FAQ</Link></li>                 
                    </ul>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="mb-3">Quick Links</h4>
                    <ul className="text-white ">
                        <li><Link to="#" className='footer-link'><i className="ri-home-4-line"><FaHome/></i>Home</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-information-line"><IoIosInformationCircle /></i>About Us</Link></li>
                        <li><Link to="#" className='footer-link'><i className="ri-phone-line"><FaPhone  /></i>Contact Us</Link></li>                 
                    </ul>
                </div>
                <div className="col-lg-3 col-md-6">
                    <h4 className="mb-3">Contact</h4>
                    <p className="small text-white"><i className="ri-map-pin-line me-2"><AiOutlineQuestionCircle /></i>78/A Floor Divo Tower</p>
                    <p className="small text-white"><i className="ri-phone-line me-2"><FaPhone /></i>(00) +888 23145 542</p>
                    <p className="small text-white"><i className="ri-mail-line me-2"><IoMail  /></i>example@gmail.com</p>                   
                </div>
            </div>
            <div className="footer-middle mt-5 px-0 py-0 px-md-4 py-md-5">
                <div className="row align-items-center">
                    <div className="col-lg-8">
                        <h2 className="navbar-brand text-white fs-2 text-uppercase">Fly<span style={{color:"#f26f55"}}>n</span>est</h2>
                        <p className="small mt-2 w-50">Travelis a transformative and enriching experience that allows individuals to explore new destinations, cultures, and landscapes.</p>
                        <div className="d-grid text-white flex-warp gap-3 mt-3">
                            <Link to="#" className='footer-link'>Terms of Use</Link>
                            <Link to="#" className='footer-link'>Privacy & Cookies</Link>
                            <Link to="#" className='footer-link'>How the Site Works</Link>                      
                        </div>
                    </div>
                    <div className="col-lg-4 mt-4 mt-lg-0">
                        <h5 className="fw-bold mb-3">Subscibe to Our New Letter</h5>
                        <form action="" className="position-relative">
                            <input type="email" className="form-control" placeholder='Enter your email'/>
                            <button type='submit' className="btn position-absolute top-0 end-0"><i className="ri-send-plane-line"><RiSendPlaneFill /></i></button>
                        </form>
                    </div>
                </div>
            </div> 
            <div className="footer-bottom text-center border-top pt-3 pb-3">
                <div className="row">
                    <div className="col-md-6 text-start">
                        <h6 className="mb-0 small">© 2026 intiTheme, All rights reserved</h6>
                    </div>
                    <div className="col-md-6 text-end">
                        <h6 className="mb-0 small">Powered by @K2infocom</h6>
                    </div>
                </div>
                </div>            
        </div>
    </footer>
    </>);
}
export default Footer;
