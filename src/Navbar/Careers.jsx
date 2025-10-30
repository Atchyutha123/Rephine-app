import React from 'react';
import "./Careers.css";
import CareersPart1 from '../CareersPart1';
import CareersPart2 from '../CareersPart2';
import CareersPart3 from '../CareersPart3';

const Careers = () => {
  return (
    <div>
      <div className='careers-1'>
        <div className="careers-1-2">
          <div className='careers-1-3'>
            <div className='careers-1-4'>
              <span>Join Our Team</span>
            </div>
            <div className='careers-1-5'>
              <h1>
                <span className='careersspan'>Build Your Career</span> <br />
                <span>With Us</span>
              </h1>
              <p>Join PharmaCompliance and be part of a team dedicated to ensuring pharmaceutical compliance worldwide. We offer challenging opportunities for professional growth in a collaborative environment.</p>
            </div>
            <div className='careers-1-6'>
              <div className='careers-1-7'>
                <button>View Open Postion</button>
              </div>
              <div className='careers-1-8'>
                <button>Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <CareersPart1 />
      <CareersPart2 />
      <CareersPart3 />
    </div>
  )
}

export default Careers