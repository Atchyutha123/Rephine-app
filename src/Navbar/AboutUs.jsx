import React from 'react';
import "./AboutUs.css";
import AboutUsPart1 from '../AboutUsPart1';
import AboutUsPart2 from '../AboutUsPart2';
import AboutUsPart3 from '../AboutUsPart3';
import AboutUsPart4 from '../AboutUsPart4';
import AboutUsPart5 from '../AboutUsPart5';

const AboutUs = () => {
  return (
    <div>
      <div className='aboutus-1'>
        <div className="aboutus-1-2">
          <div className='home-1-3'>
            <div className='aboutus-1-4'>
              <span>About</span>
            </div>
            <div className='aboutus-1-5'>
              <h1>
                <span className='aboutusspan'>Guiding Your Path</span>
                <span>to Compliance</span>
              </h1>
              <p>PharmaCompliance is a leading provider of GMP auditing and regulatory expertise.</p>
            </div>
            <div className='aboutus-1-6'>
              <div className='aboutus-1-7'>
                <button>Contact Us</button>
              </div>
              <div className='aboutus-1-8'>
                <button>Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <AboutUsPart1 /> 
      <AboutUsPart2 />
      <AboutUsPart3 /> 
      <AboutUsPart4 /> 
      <AboutUsPart5 /> 
    </div>
  )
}

export default AboutUs