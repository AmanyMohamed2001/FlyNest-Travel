import React from 'react'
import './Navbar.css';
import { useNavigate } from 'react-router-dom';



function Contact() {
    const navigate = useNavigate();
    const handleSubmit = (e) => {
    e.preventDefault(); 
    navigate('/');      
  };

  return (<>
  <div className="contact-section main-wrapper">
    <div className="container">
        <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-9">
                <div className="contact-card">
                    <h4 className="contact-heading">Feel Eree to Write Us Anytime</h4>
                    <form onSubmit={handleSubmit} className="contact-form">
                    <div className="row g-4">
                        <div className="col-sm-6"><input type="text" placeholder='Enter Your Name' className="form-control custom-input" /></div>
                        <div className="col-sm-6"><input type="email" placeholder='Enter Your Email' className="form-control custom-input" /></div>
                        <div className="col-sm-6"><input type="number" placeholder='Your Phone' className="form-control custom-input" /></div>
                        <div className="col-sm-6"><input type="text" placeholder='Select Subject' className="form-control custom-input" /></div>                    
                        <div className="col-sm-12"><textarea name="" id="" placeholder='Enter Your Message...' rows="5" className="form-control custom-textarea"></textarea></div>
                    </div>
                    <div className="mt-4"><button type='submit' className="btn send-btn">Send Message</button></div>
              </form>
                </div>
            </div>
        </div>
    </div>
    <div className="map-container">
       <iframe title='Google Map' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d236213.00352324924!2d73.33790299148504!3d22.32233699683944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc8ab91a3ddab%3A0xac39d3bfe1473fb8!2z2YHYp9iv2YjYr9in2LHYp9iMINi62YjYrNin2LHYp9iq2Iwg2KfZhNmH2YbYrw!5e0!3m2!1sar!2seg!4v1797439786054!5m2!1sar!2seg" className='map-frame' width="600" height="450" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe> 
    </div>
  </div>
  </>)
}

export default Contact
