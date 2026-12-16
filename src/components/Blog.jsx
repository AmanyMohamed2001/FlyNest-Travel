import React from 'react'
import vanimg from '../images/news-6.png';
import news1 from '../images/news-1.png';
import news2 from '../images/news-2.png';
import news3 from '../images/news-3.png';
import news4 from '../images/news-4.png';
import news5 from '../images/tour_5.png';
import news6 from '../images/news-6.png';
import news7 from '../images/news-7.png';
import news8 from '../images/news-8.png';
import news9 from '../images/news-9.png';
import { RiTimeLine } from "react-icons/ri";
import { RiUserLine } from "react-icons/ri";
import './Navbar.css';

function Blog() {
  return (<>
  <div className="blog-section main-wrapper text-white">
    <div className="container">
        <div className="row">
            <div className="col-lg-6 mb-4">
                <img src={vanimg} alt="Travel Post 1" className="blog-section-main-img img-fluid rpounded" />
            </div>
           <div className="col-lg-6">
                <div className="blog-section-post mb-4">
                    <small className="blog-section-small-text">Tour Guide</small>
                    <h6 className="blog-section-card-title">The World is a Book Those Who do not Travel Read O nly One Page.</h6>
                    <div className="d-flex justify-content-between blog-section-meta small">
                        <span>Crish Jorden</span>
                        <span><i className="ri-time-line me-1"><RiTimeLine /></i>10 Min Read</span>
                    </div>
                </div>
                <div className="blog-section-post mb-4">
                    <small className="blog-section-small-text">Tour Guide</small>
                    <h6 className="blog-section-card-title">A Good Traveler Has no Fixed Plan and is Not Intent on Arriving.</h6>
                    <div className="d-flex justify-content-between blog-section-meta small">
                        <span>David Warner</span>
                        <span><i className="ri-time-line me-1"><RiTimeLine /></i>10 Min Read</span>
                    </div>
                </div>
                <div className="blog-section-post mb-4">
                    <small className="blog-section-small-text">Tour Guide</small>
                    <h6 className="blog-section-card-title">We Travel, Some of us Forever, to Seek Other States, Other Souls.</h6>
                    <div className="d-flex justify-content-between blog-section-meta small">
                        <span>David Malan</span>
                        <span><i className="ri-time-line me-1"><RiTimeLine /></i>10 Min Read</span>
                    </div>
                </div>
            </div>
        </div>
        <div className="row pt-4">
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news1} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Travel</small>
                        <h6 className="blog-section-card-title">Exploring the Mountains A Journey into the Wild.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Sarah Lee</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>8 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news2} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Culture</small>
                        <h6 className="blog-section-card-title">Immersing in Local Tranditions: The Heart of the City.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Michael Smith</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>6 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news3} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Advantture</small>
                        <h6 className="blog-section-card-title">Sailing the Seas: Epic Tales from the Ocean</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Anna Wright</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>9 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news4} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Nature</small>
                        <h6 className="blog-section-card-title">Discovering Hidden Waterfalls: A Photographer's Paradise</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Jason Lee</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>7 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news5} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Lifestyle</small>
                        <h6 className="blog-section-card-title">Minimalist Travel: How Pack Light and Smart.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Emma Davis</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>5 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news6} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Exploration</small>
                        <h6 className="blog-section-card-title">The Art Of Slow Travel: Embracing the Journey.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Oliver Brown</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>12 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news7} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Culture</small>
                        <h6 className="blog-section-card-title">Wandering Through Time: Discovering Hidden Clutural Gems.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Lucas Reed</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>7 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news8} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Nature</small>
                        <h6 className="blog-section-card-title">Into the Wilderness: Embracing Earth's Untamed Beauty.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine /></i>Grace Palmer</span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>8 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
             <div className="col-lg-4 col-md-6 mb-4">
                <div className="blog-section-card rounded overflow-hidden">
                    <img src={news9} alt="Travel Post 1" className="img-fluid" />
                    <div className="p-3">
                        <small className="blog-section-small-text">Exploration</small>
                        <h6 className="blog-section-card-title">Bayond the Horizon: Stories of Bold Expedition.</h6>
                        <div className="d-flex justify-content-between blog-section-meta small">
                            <span><i className="ri-user-line me-1"><RiUserLine />Oliver Chase</i></span>
                            <span><i className="ri-time-line me-1"><RiTimeLine /></i>11 Min Read</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </div>
  </>)
}

export default Blog