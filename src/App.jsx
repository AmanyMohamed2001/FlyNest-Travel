import { useState } from 'react'
import { Routes,Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Pagesindex from './components/Pagesindex';
import ToursDetails from './components/ToursDetails';
import Home from './components/Home';
import Cart from './components/Cart';
import ConfirmYourBooking from './components/ConfirmYourBooking';
import TourBookingSummery from './components/TourBookingSummery';
import PaymentPage from './components/PaymentPage';
import InvoiceDecument from './components/InvoiceDecument';
import Tours from './components/Tours';
import Hotel from './components/Hotel';
import Transports from './components/Transports';
import Restaurants from './components/Restaurants';
import About from './components/About';
import Blog from './components/Blog';
import Contact from './components/Contact';


function App() {

  return (<>
  <Navbar/>
  <Routes>
   <Route path='/' element={<Pagesindex/>}/>
   <Route path='/tours-details/:id' element={<ToursDetails/>}/>
   <Route path='/pagesindex' element={<Pagesindex/>}/>
   <Route path='/cart' element={<Cart/>}/>
   <Route path='/home' element={<Home/>}/>
   <Route path='/about' element={<About/>}/>
   <Route  path='/confirmyourbooking' element={<ConfirmYourBooking/>}/>
   <Route path='/tourbookingsummery' element={<TourBookingSummery/>}/>
   <Route path='/paymentpage' element={<PaymentPage/>}/>
   <Route path='/invoicedocument' element={<InvoiceDecument/>}/>
   <Route path='/tours' element={<Tours/>}/>
   <Route path='/hotel' element={<Hotel/>}/>
   <Route path='transports' element={<Transports/>}/>
   <Route path='/restaurants' element={<Restaurants/>}/>
   <Route path='/blog' element={<Blog/>}/>
   <Route path='/contact' element={<Contact/>}/>
  </Routes>
<Footer/>
</>)
}

export default App
